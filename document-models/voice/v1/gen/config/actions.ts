import type { Action } from "document-model";
import type { SetChannelIdInput, SetMaxParticipantsInput } from "../types.js";

export type SetChannelIdAction = Action & {
  type: "SET_CHANNEL_ID";
  input: SetChannelIdInput;
};
export type SetMaxParticipantsAction = Action & {
  type: "SET_MAX_PARTICIPANTS";
  input: SetMaxParticipantsInput;
};

export type VoiceConfigAction = SetChannelIdAction | SetMaxParticipantsAction;
