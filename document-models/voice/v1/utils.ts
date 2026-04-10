import type { DocumentModelUtils } from "document-model";
import type { VoicePHState } from "./gen/types.js";
import { utils as genUtils } from "./gen/utils.js";
import * as customUtils from "./src/utils.js";

/** Utils for the Voice document model */
export const utils: DocumentModelUtils<VoicePHState> = {
  ...genUtils,
  ...customUtils,
};
