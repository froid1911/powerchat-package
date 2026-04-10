import type { VoiceConfigOperations } from "document-models/voice/v1";

export const voiceConfigOperations: VoiceConfigOperations = {
  setChannelIdOperation(state, action) {
    state.channelId = action.input.channelId;
  },
  setMaxParticipantsOperation(state, action) {
    state.maxParticipants = action.input.maxParticipants || null;
  },
};
