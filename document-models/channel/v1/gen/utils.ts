import type { DocumentModelUtils } from "document-model";
import {
  baseCreateDocument,
  baseSaveToFileHandle,
  baseLoadFromInput,
  defaultBaseState,
  generateId,
} from "document-model";
import { reducer } from "./reducer.js";
import { channelDocumentType } from "./document-type.js";
import {
  assertIsChannelDocument,
  assertIsChannelState,
  isChannelDocument,
  isChannelState,
} from "./document-schema.js";
import type {
  ChannelGlobalState,
  ChannelLocalState,
  ChannelPHState,
} from "./types.js";

export const initialGlobalState: ChannelGlobalState = {
  name: null,
  description: null,
  topic: null,
  channelType: "TEXT",
  visibility: "PUBLIC",
  participants: [],
};
export const initialLocalState: ChannelLocalState = {};

export const utils: DocumentModelUtils<ChannelPHState> = {
  fileExtension: "chat",
  createState(state) {
    return {
      ...defaultBaseState(),
      global: { ...initialGlobalState, ...state?.global },
      local: { ...initialLocalState, ...state?.local },
    };
  },
  createDocument(state) {
    const document = baseCreateDocument(utils.createState, state);

    document.header.documentType = channelDocumentType;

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
    return isChannelState(state);
  },
  assertIsStateOfType(state) {
    return assertIsChannelState(state);
  },
  isDocumentOfType(document) {
    return isChannelDocument(document);
  },
  assertIsDocumentOfType(document) {
    return assertIsChannelDocument(document);
  },
};
