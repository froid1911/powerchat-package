import { baseActions } from "document-model";
import { groupGroupActions } from "./gen/creators.js";

/** Actions for the Group document model */

export const actions = { ...baseActions, ...groupGroupActions };
