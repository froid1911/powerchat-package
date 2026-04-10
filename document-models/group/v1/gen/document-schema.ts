import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
} from "document-model";
import { z } from "zod";
import { groupDocumentType } from "./document-type.js";
import { GroupStateSchema } from "./schema/zod.js";
import type { GroupDocument, GroupPHState } from "./types.js";

/** Schema for validating the header object of a Group document */
export const GroupDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(groupDocumentType),
});

/** Schema for validating the state object of a Group document */
export const GroupPHStateSchema = BaseDocumentStateSchema.extend({
  global: GroupStateSchema(),
});

export const GroupDocumentSchema = z.object({
  header: GroupDocumentHeaderSchema,
  state: GroupPHStateSchema,
  initialState: GroupPHStateSchema,
});

/** Simple helper function to check if a state object is a Group document state object */
export function isGroupState(state: unknown): state is GroupPHState {
  return GroupPHStateSchema.safeParse(state).success;
}

/** Simple helper function to assert that a document state object is a Group document state object */
export function assertIsGroupState(
  state: unknown,
): asserts state is GroupPHState {
  GroupPHStateSchema.parse(state);
}

/** Simple helper function to check if a document is a Group document */
export function isGroupDocument(document: unknown): document is GroupDocument {
  return GroupDocumentSchema.safeParse(document).success;
}

/** Simple helper function to assert that a document is a Group document */
export function assertIsGroupDocument(
  document: unknown,
): asserts document is GroupDocument {
  GroupDocumentSchema.parse(document);
}
