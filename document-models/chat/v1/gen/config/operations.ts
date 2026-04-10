import { type SignalDispatch } from "document-model";
import type { SetChannelIdAction } from "./actions.js";
import type { ChatState } from "../types.js";

export interface ChatConfigOperations {
  setChannelIdOperation: (
    state: ChatState,
    action: SetChannelIdAction,
    dispatch?: SignalDispatch,
  ) => void;
}
