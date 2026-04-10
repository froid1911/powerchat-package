import type { Action } from "document-model";
import type { SetChannelIdInput } from "../types.js";

export type SetChannelIdAction = Action & {
  type: "SET_CHANNEL_ID";
  input: SetChannelIdInput;
};

export type ChatConfigAction = SetChannelIdAction;
