import type { DocumentModelUtils } from "document-model";
import type { ChatPHState } from "./gen/types.js";
import { utils as genUtils } from "./gen/utils.js";
import * as customUtils from "./src/utils.js";

/** Utils for the Chat document model */
export const utils: DocumentModelUtils<ChatPHState> = {
  ...genUtils,
  ...customUtils,
};
