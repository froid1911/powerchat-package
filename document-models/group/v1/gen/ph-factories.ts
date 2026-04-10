/**
 * Factory methods for creating GroupDocument instances
 */
import type { PHAuthState, PHDocumentState, PHBaseState } from "document-model";
import { createBaseState, defaultBaseState } from "document-model";
import type {
  GroupDocument,
  GroupGlobalState,
  GroupLocalState,
  GroupPHState,
} from "./types.js";
import { utils } from "./utils.js";

export function defaultGlobalState(): GroupGlobalState {
  return { name: null, channelIds: [] };
}

export function defaultLocalState(): GroupLocalState {
  return {};
}

export function defaultPHState(): GroupPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<GroupGlobalState>,
): GroupGlobalState {
  return {
    ...defaultGlobalState(),
    ...(state || {}),
  } as GroupGlobalState;
}

export function createLocalState(
  state?: Partial<GroupLocalState>,
): GroupLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as GroupLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<GroupGlobalState>,
  localState?: Partial<GroupLocalState>,
): GroupPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

/**
 * Creates a GroupDocument with custom global and local state
 * This properly handles the PHBaseState requirements while allowing
 * document-specific state to be set.
 */
export function createGroupDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<GroupGlobalState>;
    local?: Partial<GroupLocalState>;
  }>,
): GroupDocument {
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
