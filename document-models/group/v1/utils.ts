import type { DocumentModelUtils } from "document-model";
import type { GroupPHState } from "./gen/types.js";
import { utils as genUtils } from "./gen/utils.js";
import * as customUtils from "./src/utils.js";

/** Utils for the Group document model */
export const utils: DocumentModelUtils<GroupPHState> = {
  ...genUtils,
  ...customUtils,
};
