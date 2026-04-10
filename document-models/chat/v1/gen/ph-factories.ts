/**
 * Factory methods for creating ChatDocument instances
 */
import type { PHAuthState, PHDocumentState, PHBaseState } from "document-model";
import { createBaseState, defaultBaseState } from "document-model";
import type {
  ChatDocument,
  ChatGlobalState,
  ChatLocalState,
  ChatPHState,
} from "./types.js";
import { utils } from "./utils.js";

export function defaultGlobalState(): ChatGlobalState {
  return { channelId: null, messages: [], pinnedMessageIds: [] };
}

export function defaultLocalState(): ChatLocalState {
  return {};
}

export function defaultPHState(): ChatPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<ChatGlobalState>,
): ChatGlobalState {
  return {
    ...defaultGlobalState(),
    ...(state || {}),
  } as ChatGlobalState;
}

export function createLocalState(
  state?: Partial<ChatLocalState>,
): ChatLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as ChatLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<ChatGlobalState>,
  localState?: Partial<ChatLocalState>,
): ChatPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

/**
 * Creates a ChatDocument with custom global and local state
 * This properly handles the PHBaseState requirements while allowing
 * document-specific state to be set.
 */
export function createChatDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<ChatGlobalState>;
    local?: Partial<ChatLocalState>;
  }>,
): ChatDocument {
  const document = utils.createDocument(
    state
      ? createState(
          createBaseState(state.auth, state.document),
          state.global,
          state.local,
        )
      : undefined,
  );

  return document;
}
