import type { Action } from "document-model";
import type { SendSignalInput, ClearSignalsInput } from "../types.js";

export type SendSignalAction = Action & {
  type: "SEND_SIGNAL";
  input: SendSignalInput;
};
export type ClearSignalsAction = Action & {
  type: "CLEAR_SIGNALS";
  input: ClearSignalsInput;
};

export type VoiceSignalingAction = SendSignalAction | ClearSignalsAction;
