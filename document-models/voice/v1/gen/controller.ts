import { PHDocumentController } from "document-model";
import { Voice } from "../module.js";
import type { VoiceAction, VoicePHState } from "./types.js";

export const VoiceController = PHDocumentController.forDocumentModel<
  VoicePHState,
  VoiceAction
>(Voice);
