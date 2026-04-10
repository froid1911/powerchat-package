import type { VoiceSignalingOperations } from "document-models/voice/v1";

export const voiceSignalingOperations: VoiceSignalingOperations = {
  sendSignalOperation(state, action) {
    state.signals.push({
      id: action.input.id,
      fromPeerId: action.input.fromPeerId,
      toPeerId: action.input.toPeerId,
      signalType: action.input.signalType,
      data: action.input.data,
      timestamp: action.input.timestamp,
    });
  },
  clearSignalsOperation(state, action) {
    state.signals = state.signals.filter(
      (s) => s.toPeerId !== action.input.peerId,
    );
  },
};
