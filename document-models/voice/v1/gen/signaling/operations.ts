import { type SignalDispatch } from "document-model";
import type { SendSignalAction, ClearSignalsAction } from "./actions.js";
import type { VoiceState } from "../types.js";

export interface VoiceSignalingOperations {
  sendSignalOperation: (
    state: VoiceState,
    action: SendSignalAction,
    dispatch?: SignalDispatch,
  ) => void;
  clearSignalsOperation: (
    state: VoiceState,
    action: ClearSignalsAction,
    dispatch?: SignalDispatch,
  ) => void;
}
