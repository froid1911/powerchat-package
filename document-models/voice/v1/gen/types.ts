import type { PHDocument, PHBaseState } from "document-model";
import type { VoiceAction } from "./actions.js";
import type { VoiceState as VoiceGlobalState } from "./schema/types.js";

type VoiceLocalState = Record<PropertyKey, never>;

type VoicePHState = PHBaseState & {
  global: VoiceGlobalState;
  local: VoiceLocalState;
};
type VoiceDocument = PHDocument<VoicePHState>;

export * from "./schema/types.js";

export type {
  VoiceGlobalState,
  VoiceLocalState,
  VoicePHState,
  VoiceAction,
  VoiceDocument,
};
