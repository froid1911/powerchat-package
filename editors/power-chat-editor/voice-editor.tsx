import { useRenownAuth } from "@powerhousedao/reactor-browser";
import { generateId } from "document-model";
import React, { useCallback, useEffect, useState } from "react";
import { useSelectedVoiceDocument } from "document-models/voice";
import { useChannelDocumentById } from "document-models/channel";
import {
  joinVoice,
  leaveVoice,
  mute,
  unmute,
  deafen,
  undeafen,
} from "../../document-models/voice/v1/gen/voice/creators.js";
import {
  sendSignal,
  clearSignals,
} from "../../document-models/voice/v1/gen/signaling/creators.js";
import { VoiceRoom } from "./components/VoiceRoom.js";
import { PowerChatStyles } from "./components/PowerChatStyles.js";
import { useVoiceEngine } from "./hooks/useVoiceEngine.js";

function useCurrentUser() {
  const auth = useRenownAuth();
  const did = auth.user?.did;
  const displayName =
    auth.displayName ||
    auth.user?.profile?.username ||
    auth.ensName ||
    auth.displayAddress ||
    "Anonymous";
  const avatarUrl = auth.avatarUrl || auth.user?.profile?.userImage || null;

  return {
    id: did || "anonymous",
    name: displayName,
    avatarUrl,
    isLoggedIn: auth.status === "authorized" && !!did,
  };
}

export default function VoiceEditor() {
  const [voiceDoc, dispatch] = useSelectedVoiceDocument();
  const currentUser = useCurrentUser();

  const channelId = voiceDoc.state.global.channelId;
  const [channelDoc] = useChannelDocumentById(channelId);

  const voiceState = voiceDoc.state.global;
  const channelName =
    channelDoc?.state.global.name ||
    channelDoc?.header.name ||
    voiceDoc.header.name ||
    "Voice";

  const me = voiceState.activeParticipants.find((p) => p.id === currentUser.id);
  const isInVoice = !!me;
  const isMuted = me?.isMuted ?? false;
  const isDeafened = me?.isDeafened ?? false;

  const [isMicTesting, setIsMicTesting] = useState(false);

  const handleSendSignal = useCallback(
    (toPeerId: string, signalType: string, data: string) => {
      dispatch(
        sendSignal({
          id: generateId(),
          fromPeerId: currentUser.id,
          toPeerId,
          signalType,
          data,
          timestamp: new Date().toISOString(),
        }),
      );
    },
    [dispatch, currentUser.id],
  );

  const handleClearSignals = useCallback(() => {
    dispatch(clearSignals({ peerId: currentUser.id }));
  }, [dispatch, currentUser.id]);

  const {
    startAudio,
    stopAudio,
    setMuted: setAudioMuted,
    playMute,
    playUnmute,
    playDeafen,
    playUndeafen,
    toggleMicTest,
  } = useVoiceEngine({
    roomId: voiceDoc.header.id,
    userId: currentUser.id,
    isActive: isInVoice,
    peerIds: voiceState.activeParticipants.map((p) => p.id),
    signals: voiceState.signals,
    onSendSignal: handleSendSignal,
    onClearSignals: handleClearSignals,
  });

  const handleJoin = useCallback(() => {
    if (!currentUser.isLoggedIn) return;
    dispatch(
      joinVoice({
        id: currentUser.id,
        name: currentUser.name,
        avatar: currentUser.avatarUrl,
        joinedAt: new Date().toISOString(),
      }),
    );
    startAudio();
  }, [dispatch, currentUser, startAudio]);

  const handleLeave = useCallback(() => {
    dispatch(leaveVoice({ participantId: currentUser.id }));
    setIsMicTesting(false);
    stopAudio();
  }, [dispatch, currentUser.id, stopAudio]);

  const handleMute = useCallback(() => {
    dispatch(mute({ participantId: currentUser.id }));
    setAudioMuted(true);
    playMute();
  }, [dispatch, currentUser.id, setAudioMuted, playMute]);

  const handleUnmute = useCallback(() => {
    dispatch(unmute({ participantId: currentUser.id }));
    setAudioMuted(false);
    playUnmute();
  }, [dispatch, currentUser.id, setAudioMuted, playUnmute]);

  const handleDeafen = useCallback(() => {
    dispatch(deafen({ participantId: currentUser.id }));
    setAudioMuted(true);
    playDeafen();
  }, [dispatch, currentUser.id, setAudioMuted, playDeafen]);

  const handleUndeafen = useCallback(() => {
    dispatch(undeafen({ participantId: currentUser.id }));
    playUndeafen();
  }, [dispatch, currentUser.id, playUndeafen]);

  const handleToggleMicTest = useCallback(() => {
    const active = toggleMicTest();
    setIsMicTesting(active);
  }, [toggleMicTest]);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  return (
    <div className="powerchat-channel-editor">
      <PowerChatStyles />
      <VoiceRoom
        channelName={channelName}
        participants={voiceState.activeParticipants}
        currentUserId={currentUser.id}
        isInVoice={isInVoice}
        isMuted={isMuted}
        isDeafened={isDeafened}
        isMicTesting={isMicTesting}
        onJoin={handleJoin}
        onLeave={handleLeave}
        onMute={handleMute}
        onUnmute={handleUnmute}
        onDeafen={handleDeafen}
        onUndeafen={handleUndeafen}
        onToggleMicTest={handleToggleMicTest}
      />
    </div>
  );
}
