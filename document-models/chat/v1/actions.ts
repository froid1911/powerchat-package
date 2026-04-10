import { baseActions } from "document-model";
import { chatConfigActions, chatMessagesActions } from "./gen/creators.js";

/** Actions for the Chat document model */

export const actions = {
  ...baseActions,
  ...chatConfigActions,
  ...chatMessagesActions,
};
