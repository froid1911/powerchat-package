import React from "react";
import type { VoiceParticipant } from "document-models/voice/v1";
import { Avatar } from "./Avatar.js";

interface VoiceRoomProps {
  channelName: string;
  participants: VoiceParticipant[];
  currentUserId: string;
  isInVoice: boolean;
  isMuted: boolean;
  isDeafened: boolean;
  isMicTesting: boolean;
  onJoin: () => void;
  onLeave: () => void;
  onMute: () => void;
  onUnmute: () => void;
  onDeafen: () => void;
  onUndeafen: () => void;
  onToggleMicTest: () => void;
}

export function VoiceRoom({
  channelName,
  participants,
  currentUserId,
  isInVoice,
  isMuted,
  isDeafened,
  isMicTesting,
  onJoin,
  onLeave,
  onMute,
  onUnmute,
  onDeafen,
  onUndeafen,
  onToggleMicTest,
}: VoiceRoomProps) {
  return (
    <div className="powerchat-voice-room">
      <div className="powerchat-voice-room-header">
        <svg width="24" height="24" viewBox="0 0 16 16">
          <path
            fill="#23a559"
            d="M11.536 14.01A8.47 8.47 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.48 7.48 0 0 1 13.026 8c0 2.071-.84 3.946-2.198 5.303l.708.707z"
          />
          <path
            fill="#23a559"
            d="M10.121 12.596A6.48 6.48 0 0 0 12.026 8a6.48 6.48 0 0 0-1.905-4.596l-.707.707A5.48 5.48 0 0 1 11.026 8a5.48 5.48 0 0 1-1.612 3.889l.707.707z"
          />
          <path
            fill="#23a559"
            d="M8.707 11.182A4.49 4.49 0 0 0 10.026 8a4.49 4.49 0 0 0-1.319-3.182l-.707.707A3.49 3.49 0 0 1 9.026 8a3.49 3.49 0 0 1-1.026 2.475l.707.707zM6.026 4v8l-3-3H1.026v-2h2l3-3z"
          />
        </svg>
        <h2>{channelName}</h2>
      </div>

      <div className="powerchat-voice-participants-grid">
        {participants.map((p) => (
          <div
            key={p.id}
            className={`powerchat-voice-participant-card ${p.id === currentUserId ? "self" : ""}`}
          >
            <div className="powerchat-voice-avatar-wrap">
              <Avatar name={p.name} size={80} />
              {p.isMuted && (
                <div className="powerchat-voice-mute-badge">
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <path
                      fill="#fff"
                      d="M13 8c0-.6-.1-1.2-.3-1.7l-1.1 1.1c0 .2.1.4.1.6 0 2.2-1.8 4-4 4-.2 0-.4 0-.6-.1l-1.1 1.1c.5.2 1.1.3 1.7.3 3 0 5.3-2.3 5.3-5.3zM9 3.1V1c0-.6-.4-1-1-1S7 .4 7 1v5.2L9 3.1zM1.3 1.7L0 3l4.3 4.3C4.1 7.5 4 7.7 4 8c0 2.2 1.8 4 4 4 .3 0 .5-.1.7-.1L10.4 13.6c-.7.3-1.5.4-2.4.4-3 0-5.3-2.3-5.3-5.3H1.3c0 3.4 2.7 6.2 6 6.6V17c0 .6.4 1 1 1s1-.4 1-1v-1.7c1-.1 1.8-.5 2.6-1L14.7 17l1.3-1.3L1.3 1.7z"
                    />
                  </svg>
                </div>
              )}
            </div>
            <span className="powerchat-voice-participant-name">{p.name}</span>
          </div>
        ))}
        {participants.length === 0 && (
          <div className="powerchat-voice-empty">
            <svg width="48" height="48" viewBox="0 0 16 16" opacity="0.3">
              <path
                fill="currentColor"
                d="M6 4v8l-3-3H1v-2h2l3-3zm4.5 4a2.5 2.5 0 0 0-1.5-2.3v4.6A2.5 2.5 0 0 0 10.5 8z"
              />
            </svg>
            <p>No one is in this voice channel yet</p>
          </div>
        )}
      </div>

      <div className="powerchat-voice-controls">
        {isInVoice ? (
          <>
            <button
              className={`powerchat-voice-control-btn ${isMuted ? "active" : ""}`}
              onClick={isMuted ? onUnmute : onMute}
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? (
                <svg width="24" height="24" viewBox="0 0 16 16">
                  <path
                    fill="currentColor"
                    d="M13 8c0-.6-.1-1.2-.3-1.7l-1.1 1.1c0 .2.1.4.1.6 0 2.2-1.8 4-4 4-.2 0-.4 0-.6-.1l-1.1 1.1c.5.2 1.1.3 1.7.3 3 0 5.3-2.3 5.3-5.3zM9 3.1V1c0-.6-.4-1-1-1S7 .4 7 1v5.2L9 3.1zM1.3 1.7L0 3l4.3 4.3C4.1 7.5 4 7.7 4 8c0 2.2 1.8 4 4 4 .3 0 .5-.1.7-.1L10.4 13.6c-.7.3-1.5.4-2.4.4-3 0-5.3-2.3-5.3-5.3H1.3c0 3.4 2.7 6.2 6 6.6V17c0 .6.4 1 1 1s1-.4 1-1v-1.7c1-.1 1.8-.5 2.6-1L14.7 17l1.3-1.3L1.3 1.7z"
                  />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 16 16">
                  <path
                    fill="currentColor"
                    d="M8 12c2.2 0 4-1.8 4-4V4c0-2.2-1.8-4-4-4S4 1.8 4 4v4c0 2.2 1.8 4 4 4zm5.3-4c0 3-2.3 5.3-5.3 5.3S2.7 11 2.7 8H1.3c0 3.4 2.7 6.2 6 6.6V17c0 .6.4 1 1 1s1-.4 1-1v-2.4c3.4-.4 6.1-3.2 6.1-6.6H13.3z"
                  />
                </svg>
              )}
            </button>
            <button
              className={`powerchat-voice-control-btn ${isDeafened ? "active" : ""}`}
              onClick={isDeafened ? onUndeafen : onDeafen}
              title={isDeafened ? "Undeafen" : "Deafen"}
            >
              {isDeafened ? (
                <svg width="24" height="24" viewBox="0 0 16 16">
                  <path
                    fill="currentColor"
                    d="M1.3 1.7L0 3l3.5 3.5C2 7.5 1 9.1 1 11v1c0 .6.4 1 1 1h2l4 3v-5.2l3.7 3.7c-.6.4-1.3.7-2 .9v1.1c1-.2 1.9-.6 2.7-1.2L14.7 17l1.3-1.3L1.3 1.7zM12 8.6V4l-4.3 3.3L12 8.6zM8 1L5.5 3.2 8 5.5V1z"
                  />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 16 16">
                  <path
                    fill="currentColor"
                    d="M12 8V4c0-2.2-1.8-4-4-4L4 4v4c0 1.1.4 2 1 2.7V12l3 2.3V16l4-3h2c.6 0 1-.4 1-1v-1c0-1.9-1-3.5-2.5-4.5L12 8zm-2.5 0A2.5 2.5 0 0 0 8 5.5v4.6A2.5 2.5 0 0 0 9.5 8z"
                  />
                </svg>
              )}
            </button>
            <button
              className={`powerchat-voice-control-btn mic-test ${isMicTesting ? "active" : ""}`}
              onClick={onToggleMicTest}
              title={isMicTesting ? "Stop mic test" : "Test microphone"}
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5zm6 6c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"
                />
              </svg>
            </button>
            <button
              className="powerchat-voice-control-btn disconnect"
              onClick={onLeave}
              title="Disconnect"
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.75-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.956.956 0 0 1 0-1.36C3.44 8.7 7.5 7 12 7s8.56 1.7 11.71 4.72c.18.18.29.44.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28a11.27 11.27 0 0 0-2.67-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z"
                />
              </svg>
            </button>
          </>
        ) : (
          <button className="powerchat-voice-join-btn" onClick={onJoin}>
            <svg width="20" height="20" viewBox="0 0 16 16">
              <path
                fill="currentColor"
                d="M6 4v8l-3-3H1v-2h2l3-3zm4.5 4a2.5 2.5 0 0 0-1.5-2.3v4.6A2.5 2.5 0 0 0 10.5 8z"
              />
            </svg>
            Join Voice Channel
          </button>
        )}
      </div>
    </div>
  );
}
