import {
  VoiceChannelFullError,
  AlreadyInVoiceError,
  NotInVoiceError,
} from "../../gen/voice/error.js";
import type { VoiceVoiceOperations } from "document-models/voice/v1";

export const voiceVoiceOperations: VoiceVoiceOperations = {
  joinVoiceOperation(state, action) {
    if (
      state.maxParticipants &&
      state.activeParticipants.length >= state.maxParticipants
    ) {
      throw new VoiceChannelFullError("Voice channel is full");
    }
    const existing = state.activeParticipants.find(
      (p) => p.id === action.input.id,
    );
    if (existing) {
      throw new AlreadyInVoiceError("Already in voice channel");
    }
    state.activeParticipants.push({
      id: action.input.id,
      name: action.input.name,
      avatar: action.input.avatar || null,
      joinedAt: action.input.joinedAt,
      isMuted: false,
      isDeafened: false,
    });
  },
  leaveVoiceOperation(state, action) {
    const index = state.activeParticipants.findIndex(
      (p) => p.id === action.input.participantId,
    );
    if (index === -1) {
      throw new NotInVoiceError("Not in voice channel");
    }
    state.activeParticipants.splice(index, 1);
    state.signals = state.signals.filter(
      (s) =>
        s.fromPeerId !== action.input.participantId &&
        s.toPeerId !== action.input.participantId,
    );
  },
  muteOperation(state, action) {
    const participant = state.activeParticipants.find(
      (p) => p.id === action.input.participantId,
    );
    if (!participant) {
      throw new NotInVoiceError("Not in voice channel");
    }
    participant.isMuted = true;
  },
  unmuteOperation(state, action) {
    const participant = state.activeParticipants.find(
      (p) => p.id === action.input.participantId,
    );
    if (!participant) {
      throw new NotInVoiceError("Not in voice channel");
    }
    participant.isMuted = false;
  },
  deafenOperation(state, action) {
    const participant = state.activeParticipants.find(
      (p) => p.id === action.input.participantId,
    );
    if (!participant) {
      throw new NotInVoiceError("Not in voice channel");
    }
    participant.isDeafened = true;
    participant.isMuted = true;
  },
  undeafenOperation(state, action) {
    const participant = state.activeParticipants.find(
      (p) => p.id === action.input.participantId,
    );
    if (!participant) {
      throw new NotInVoiceError("Not in voice channel");
    }
    participant.isDeafened = false;
  },
};
