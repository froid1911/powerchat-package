import { baseActions } from "document-model";
import {
  voiceConfigActions,
  voiceVoiceActions,
  voiceSignalingActions,
} from "./gen/creators.js";

/** Actions for the Voice document model */

export const actions = {
  ...baseActions,
  ...voiceConfigActions,
  ...voiceVoiceActions,
  ...voiceSignalingActions,
};
