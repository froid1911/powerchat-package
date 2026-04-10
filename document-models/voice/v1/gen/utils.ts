import type { DocumentModelUtils } from "document-model";
import {
  baseCreateDocument,
  baseSaveToFileHandle,
  baseLoadFromInput,
  defaultBaseState,
  generateId,
} from "document-model";
import { reducer } from "./reducer.js";
import { voiceDocumentType } from "./document-type.js";
import {
  assertIsVoiceDocument,
  assertIsVoiceState,
  isVoiceDocument,
  isVoiceState,
} from "./document-schema.js";
import type {
  VoiceGlobalState,
  VoiceLocalState,
  VoicePHState,
} from "./types.js";

export const initialGlobalState: VoiceGlobalState = {
  channelId: null,
  activeParticipants: [],
  maxParticipants: null,
  signals: [],
};
export const initialLocalState: VoiceLocalState = {};

export const utils: DocumentModelUtils<VoicePHState> = {
  fileExtension: "pvc",
  createState(state) {
    return {
      ...defaultBaseState(),
      global: { ...initialGlobalState, ...state?.global },
      local: { ...initialLocalState, ...state?.local },
    };
  },
  createDocument(state) {
    const document = baseCreateDocument(utils.createState, state);

    document.header.documentType = voiceDocumentType;

    // for backwards compatibility, but this is NOT a valid signed document id
    document.header.id = generateId();

    return document;
  },
  saveToFileHandle(document, input) {
    return baseSaveToFileHandle(document, input);
  },
  loadFromInput(input) {
    return baseLoadFromInput(input, reducer);
  },
  isStateOfType(state) {
    return isVoiceState(state);
  },
  assertIsStateOfType(state) {
    return assertIsVoiceState(state);
  },
  isDocumentOfType(document) {
    return isVoiceDocument(document);
  },
  assertIsDocumentOfType(document) {
    return assertIsVoiceDocument(document);
  },
};
