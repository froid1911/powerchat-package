import { PHDocumentController } from "document-model";
import { Group } from "../module.js";
import type { GroupAction, GroupPHState } from "./types.js";

export const GroupController = PHDocumentController.forDocumentModel<
  GroupPHState,
  GroupAction
>(Group);
