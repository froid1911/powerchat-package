import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
} from "document-model";
import { z } from "zod";
import { voiceDocumentType } from "./document-type.js";
import { VoiceStateSchema } from "./schema/zod.js";
import type { VoiceDocument, VoicePHState } from "./types.js";

/** Schema for validating the header object of a Voice document */
export const VoiceDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(voiceDocumentType),
});

/** Schema for validating the state object of a Voice document */
export const VoicePHStateSchema = BaseDocumentStateSchema.extend({
  global: VoiceStateSchema(),
});

export const VoiceDocumentSchema = z.object({
  header: VoiceDocumentHeaderSchema,
  state: VoicePHStateSchema,
  initialState: VoicePHStateSchema,
});

/** Simple helper function to check if a state object is a Voice document state object */
export function isVoiceState(state: unknown): state is VoicePHState {
  return VoicePHStateSchema.safeParse(state).success;
}

/** Simple helper function to assert that a document state object is a Voice document state object */
export function assertIsVoiceState(
  state: unknown,
): asserts state is VoicePHState {
  VoicePHStateSchema.parse(state);
}

/** Simple helper function to check if a document is a Voice document */
export function isVoiceDocument(document: unknown): document is VoiceDocument {
  return VoiceDocumentSchema.safeParse(document).success;
}

/** Simple helper function to assert that a document is a Voice document */
export function assertIsVoiceDocument(
  document: unknown,
): asserts document is VoiceDocument {
  VoiceDocumentSchema.parse(document);
}
