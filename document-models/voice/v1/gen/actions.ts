import type { VoiceConfigAction } from "./config/actions.js";
import type { VoiceVoiceAction } from "./voice/actions.js";
import type { VoiceSignalingAction } from "./signaling/actions.js";

export * from "./config/actions.js";
export * from "./voice/actions.js";
export * from "./signaling/actions.js";

export type VoiceAction =
  | VoiceConfigAction
  | VoiceVoiceAction
  | VoiceSignalingAction;
