import { useCallback, useRef, useEffect } from "react";
import type { Signal } from "document-models/voice/v1";

const STUN_SERVERS: RTCConfiguration = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
  ],
};

/** Sound effect helpers */
function playTone(frequency: number, duration: number, volume = 0.15) {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    osc.onended = () => ctx.close().catch(() => {});
  } catch {
    /* ignore */
  }
}

function playMuteSound() {
  playTone(480, 0.12, 0.12);
  setTimeout(() => playTone(340, 0.15, 0.1), 80);
}
function playUnmuteSound() {
  playTone(340, 0.12, 0.12);
  setTimeout(() => playTone(480, 0.15, 0.1), 80);
}
function playDeafenSound() {
  playTone(380, 0.12, 0.12);
  setTimeout(() => playTone(260, 0.18, 0.1), 80);
}
function playUndeafenSound() {
  playTone(260, 0.12, 0.12);
  setTimeout(() => playTone(440, 0.15, 0.1), 80);
}
function playJoinSound() {
  playTone(523, 0.1, 0.1);
  setTimeout(() => playTone(659, 0.1, 0.1), 100);
  setTimeout(() => playTone(784, 0.15, 0.08), 200);
}
function playLeaveSound() {
  playTone(784, 0.1, 0.1);
  setTimeout(() => playTone(523, 0.2, 0.08), 100);
}

interface PeerConnection {
  pc: RTCPeerConnection;
  peerId: string;
}

interface UseVoiceEngineProps {
  roomId: string;
  userId: string;
  isActive: boolean;
  peerIds: string[];
  signals: Signal[];
  onSendSignal: (toPeerId: string, signalType: string, data: string) => void;
  onClearSignals: () => void;
}

export function useVoiceEngine({
  roomId,
  userId,
  isActive,
  peerIds,
  signals,
  onSendSignal,
  onClearSignals,
}: UseVoiceEngineProps) {
  const streamRef = useRef<MediaStream | null>(null);
  const peersRef = useRef<Map<string, PeerConnection>>(new Map());
  const loopbackNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const processedSignalIds = useRef<Set<string>>(new Set());

  const createPeerConnection = useCallback(
    (peerId: string, initiator: boolean) => {
      // Don't create duplicate connections
      if (peersRef.current.has(peerId)) return;

      const pc = new RTCPeerConnection(STUN_SERVERS);

      // Add local audio tracks to the connection
      if (streamRef.current) {
        for (const track of streamRef.current.getAudioTracks()) {
          pc.addTrack(track, streamRef.current);
        }
      }

      // Handle incoming audio from remote peer
      pc.ontrack = (event) => {
        const audio = new Audio();
        audio.srcObject = event.streams[0];
        audio.autoplay = true;
        // Store audio element on the peer connection for cleanup
        (pc as RTCPeerConnection & { _audio?: HTMLAudioElement })._audio =
          audio;
        console.log(`[Voice] Receiving audio from ${peerId}`);
      };

      // Send ICE candidates to the remote peer
      pc.onicecandidate = (event) => {
        if (event.candidate) {
          onSendSignal(
            peerId,
            "ice-candidate",
            JSON.stringify(event.candidate.toJSON()),
          );
        }
      };

      pc.onconnectionstatechange = () => {
        console.log(`[Voice] Connection to ${peerId}: ${pc.connectionState}`);
        if (
          pc.connectionState === "failed" ||
          pc.connectionState === "closed"
        ) {
          destroyPeerConnection(peerId);
        }
      };

      peersRef.current.set(peerId, { pc, peerId });

      // If we're the initiator, create and send an offer
      if (initiator) {
        pc.createOffer()
          .then((offer) => pc.setLocalDescription(offer))
          .then(() => {
            if (pc.localDescription) {
              onSendSignal(
                peerId,
                "offer",
                JSON.stringify(pc.localDescription.toJSON()),
              );
            }
          })
          .catch((err) =>
            console.error(`[Voice] Failed to create offer for ${peerId}:`, err),
          );
      }

      console.log(
        `[Voice] Created ${initiator ? "initiating" : "receiving"} connection to ${peerId}`,
      );
    },
    [onSendSignal],
  );

  const destroyPeerConnection = useCallback((peerId: string) => {
    const peer = peersRef.current.get(peerId);
    if (peer) {
      const audioEl = (
        peer.pc as RTCPeerConnection & { _audio?: HTMLAudioElement }
      )._audio;
      if (audioEl) {
        audioEl.srcObject = null;
        audioEl.remove();
      }
      peer.pc.close();
      peersRef.current.delete(peerId);
      console.log(`[Voice] Destroyed connection to ${peerId}`);
    }
  }, []);

  const destroyAllPeers = useCallback(() => {
    for (const peerId of peersRef.current.keys()) {
      destroyPeerConnection(peerId);
    }
  }, [destroyPeerConnection]);

  // Process incoming signals
  useEffect(() => {
    if (!isActive) return;

    const mySignals = signals.filter(
      (s) => s.toPeerId === userId && !processedSignalIds.current.has(s.id),
    );

    for (const signal of mySignals) {
      processedSignalIds.current.add(signal.id);

      if (signal.signalType === "offer") {
        // Someone sent us an offer - create connection and send answer
        const existing = peersRef.current.get(signal.fromPeerId);
        if (existing) {
          existing.pc.close();
          peersRef.current.delete(signal.fromPeerId);
        }

        createPeerConnection(signal.fromPeerId, false);
        const peer = peersRef.current.get(signal.fromPeerId);
        if (peer) {
          const desc = JSON.parse(signal.data) as RTCSessionDescriptionInit;
          peer.pc
            .setRemoteDescription(new RTCSessionDescription(desc))
            .then(() => peer.pc.createAnswer())
            .then((answer) => peer.pc.setLocalDescription(answer))
            .then(() => {
              if (peer.pc.localDescription) {
                onSendSignal(
                  signal.fromPeerId,
                  "answer",
                  JSON.stringify(peer.pc.localDescription.toJSON()),
                );
              }
            })
            .catch((err) =>
              console.error(
                `[Voice] Failed to handle offer from ${signal.fromPeerId}:`,
                err,
              ),
            );
        }
      } else if (signal.signalType === "answer") {
        const peer = peersRef.current.get(signal.fromPeerId);
        if (peer) {
          const desc = JSON.parse(signal.data) as RTCSessionDescriptionInit;
          peer.pc
            .setRemoteDescription(new RTCSessionDescription(desc))
            .catch((err) =>
              console.error(
                `[Voice] Failed to handle answer from ${signal.fromPeerId}:`,
                err,
              ),
            );
        }
      } else if (signal.signalType === "ice-candidate") {
        const peer = peersRef.current.get(signal.fromPeerId);
        if (peer) {
          const candidate = JSON.parse(signal.data) as RTCIceCandidateInit;
          peer.pc
            .addIceCandidate(new RTCIceCandidate(candidate))
            .catch((err) =>
              console.error(
                `[Voice] Failed to add ICE candidate from ${signal.fromPeerId}:`,
                err,
              ),
            );
        }
      }
    }

    // Clear processed signals periodically
    if (mySignals.length > 0) {
      onClearSignals();
    }
  }, [
    signals,
    isActive,
    userId,
    createPeerConnection,
    onSendSignal,
    onClearSignals,
  ]);

  // Connect to new peers, disconnect from removed peers
  useEffect(() => {
    if (!isActive || !streamRef.current) return;

    const currentPeerIds = new Set(peersRef.current.keys());
    const targetPeerIds = new Set(peerIds.filter((id) => id !== userId));

    // Connect to new peers (we initiate if our userId is lexically greater)
    for (const peerId of targetPeerIds) {
      if (!currentPeerIds.has(peerId)) {
        const shouldInitiate = userId > peerId;
        createPeerConnection(peerId, shouldInitiate);
      }
    }

    // Disconnect from peers who left
    for (const peerId of currentPeerIds) {
      if (!targetPeerIds.has(peerId)) {
        destroyPeerConnection(peerId);
      }
    }
  }, [peerIds, isActive, userId, createPeerConnection, destroyPeerConnection]);

  const startAudio = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      streamRef.current = stream;
      audioContextRef.current = new AudioContext();
      processedSignalIds.current.clear();
      playJoinSound();
      console.log("[Voice] Microphone captured");
    } catch (err) {
      console.error("[Voice] Failed to capture microphone:", err);
    }
  }, []);

  const stopAudio = useCallback(() => {
    if (loopbackNodeRef.current) {
      loopbackNodeRef.current.disconnect();
      loopbackNodeRef.current = null;
    }
    destroyAllPeers();
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    processedSignalIds.current.clear();
    playLeaveSound();
  }, [destroyAllPeers]);

  const setMuted = useCallback((muted: boolean) => {
    if (streamRef.current) {
      for (const track of streamRef.current.getAudioTracks()) {
        track.enabled = !muted;
      }
    }
  }, []);

  const toggleMicTest = useCallback((): boolean => {
    const ctx = audioContextRef.current;
    const stream = streamRef.current;
    if (loopbackNodeRef.current) {
      loopbackNodeRef.current.disconnect();
      loopbackNodeRef.current = null;
      return false;
    }
    if (ctx && stream) {
      const source = ctx.createMediaStreamSource(stream);
      source.connect(ctx.destination);
      loopbackNodeRef.current = source;
      return true;
    }
    return false;
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      destroyAllPeers();
      if (streamRef.current) {
        for (const track of streamRef.current.getTracks()) {
          track.stop();
        }
      }
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, [destroyAllPeers]);

  return {
    startAudio,
    stopAudio,
    setMuted,
    playMute: playMuteSound,
    playUnmute: playUnmuteSound,
    playDeafen: playDeafenSound,
    playUndeafen: playUndeafenSound,
    toggleMicTest,
  };
}
