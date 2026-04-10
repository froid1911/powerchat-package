import type { DocumentModelUtils } from "document-model";
import {
  baseCreateDocument,
  baseSaveToFileHandle,
  baseLoadFromInput,
  defaultBaseState,
  generateId,
} from "document-model";
import { reducer } from "./reducer.js";
import { chatDocumentType } from "./document-type.js";
import {
  assertIsChatDocument,
  assertIsChatState,
  isChatDocument,
  isChatState,
} from "./document-schema.js";
import type { ChatGlobalState, ChatLocalState, ChatPHState } from "./types.js";

export const initialGlobalState: ChatGlobalState = {
  channelId: null,
  messages: [],
  pinnedMessageIds: [],
};
export const initialLocalState: ChatLocalState = {};

export const utils: DocumentModelUtils<ChatPHState> = {
  fileExtension: "pchat",
  createState(state) {
    return {
      ...defaultBaseState(),
      global: { ...initialGlobalState, ...state?.global },
      local: { ...initialLocalState, ...state?.local },
    };
  },
  createDocument(state) {
    const document = baseCreateDocument(utils.createState, state);

    document.header.documentType = chatDocumentType;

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
    return isChatState(state);
  },
  assertIsStateOfType(state) {
    return assertIsChatState(state);
  },
  isDocumentOfType(document) {
    return isChatDocument(document);
  },
  assertIsDocumentOfType(document) {
    return assertIsChatDocument(document);
  },
};
