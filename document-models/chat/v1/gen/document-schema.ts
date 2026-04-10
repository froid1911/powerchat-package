import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
} from "document-model";
import { z } from "zod";
import { chatDocumentType } from "./document-type.js";
import { ChatStateSchema } from "./schema/zod.js";
import type { ChatDocument, ChatPHState } from "./types.js";

/** Schema for validating the header object of a Chat document */
export const ChatDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(chatDocumentType),
});

/** Schema for validating the state object of a Chat document */
export const ChatPHStateSchema = BaseDocumentStateSchema.extend({
  global: ChatStateSchema(),
});

export const ChatDocumentSchema = z.object({
  header: ChatDocumentHeaderSchema,
  state: ChatPHStateSchema,
  initialState: ChatPHStateSchema,
});

/** Simple helper function to check if a state object is a Chat document state object */
export function isChatState(state: unknown): state is ChatPHState {
  return ChatPHStateSchema.safeParse(state).success;
}

/** Simple helper function to assert that a document state object is a Chat document state object */
export function assertIsChatState(
  state: unknown,
): asserts state is ChatPHState {
  ChatPHStateSchema.parse(state);
}

/** Simple helper function to check if a document is a Chat document */
export function isChatDocument(document: unknown): document is ChatDocument {
  return ChatDocumentSchema.safeParse(document).success;
}

/** Simple helper function to assert that a document is a Chat document */
export function assertIsChatDocument(
  document: unknown,
): asserts document is ChatDocument {
  ChatDocumentSchema.parse(document);
}
