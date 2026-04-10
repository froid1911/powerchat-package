import { type SignalDispatch } from "document-model";
import type {
  SetChannelIdAction,
  SetMaxParticipantsAction,
} from "./actions.js";
import type { VoiceState } from "../types.js";

export interface VoiceConfigOperations {
  setChannelIdOperation: (
    state: VoiceState,
    action: SetChannelIdAction,
    dispatch?: SignalDispatch,
  ) => void;
  setMaxParticipantsOperation: (
    state: VoiceState,
    action: SetMaxParticipantsAction,
    dispatch?: SignalDispatch,
  ) => void;
}
