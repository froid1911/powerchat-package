import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
} from "document-model";
import { z } from "zod";
import { channelDocumentType } from "./document-type.js";
import { ChannelStateSchema } from "./schema/zod.js";
import type { ChannelDocument, ChannelPHState } from "./types.js";

/** Schema for validating the header object of a Channel document */
export const ChannelDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(channelDocumentType),
});

/** Schema for validating the state object of a Channel document */
export const ChannelPHStateSchema = BaseDocumentStateSchema.extend({
  global: ChannelStateSchema(),
});

export const ChannelDocumentSchema = z.object({
  header: ChannelDocumentHeaderSchema,
  state: ChannelPHStateSchema,
  initialState: ChannelPHStateSchema,
});

/** Simple helper function to check if a state object is a Channel document state object */
export function isChannelState(state: unknown): state is ChannelPHState {
  return ChannelPHStateSchema.safeParse(state).success;
}

/** Simple helper function to assert that a document state object is a Channel document state object */
export function assertIsChannelState(
  state: unknown,
): asserts state is ChannelPHState {
  ChannelPHStateSchema.parse(state);
}

/** Simple helper function to check if a document is a Channel document */
export function isChannelDocument(
  document: unknown,
): document is ChannelDocument {
  return ChannelDocumentSchema.safeParse(document).success;
}

/** Simple helper function to assert that a document is a Channel document */
export function assertIsChannelDocument(
  document: unknown,
): asserts document is ChannelDocument {
  ChannelDocumentSchema.parse(document);
}
