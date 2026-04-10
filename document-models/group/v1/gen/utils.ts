import type { DocumentModelUtils } from "document-model";
import {
  baseCreateDocument,
  baseSaveToFileHandle,
  baseLoadFromInput,
  defaultBaseState,
  generateId,
} from "document-model";
import { reducer } from "./reducer.js";
import { groupDocumentType } from "./document-type.js";
import {
  assertIsGroupDocument,
  assertIsGroupState,
  isGroupDocument,
  isGroupState,
} from "./document-schema.js";
import type {
  GroupGlobalState,
  GroupLocalState,
  GroupPHState,
} from "./types.js";

export const initialGlobalState: GroupGlobalState = {
  name: null,
  channelIds: [],
};
export const initialLocalState: GroupLocalState = {};

export const utils: DocumentModelUtils<GroupPHState> = {
  fileExtension: "pgrp",
  createState(state) {
    return {
      ...defaultBaseState(),
      global: { ...initialGlobalState, ...state?.global },
      local: { ...initialLocalState, ...state?.local },
    };
  },
  createDocument(state) {
    const document = baseCreateDocument(utils.createState, state);

    document.header.documentType = groupDocumentType;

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
    return isGroupState(state);
  },
  assertIsStateOfType(state) {
    return assertIsGroupState(state);
  },
  isDocumentOfType(document) {
    return isGroupDocument(document);
  },
  assertIsDocumentOfType(document) {
    return assertIsGroupDocument(document);
  },
};
