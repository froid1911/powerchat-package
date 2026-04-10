/**
 * Factory methods for creating ChannelDocument instances
 */
import type { PHAuthState, PHDocumentState, PHBaseState } from "document-model";
import { createBaseState, defaultBaseState } from "document-model";
import type {
  ChannelDocument,
  ChannelGlobalState,
  ChannelLocalState,
  ChannelPHState,
} from "./types.js";
import { utils } from "./utils.js";

export function defaultGlobalState(): ChannelGlobalState {
  return {
    name: null,
    description: null,
    topic: null,
    channelType: "TEXT",
    visibility: "PUBLIC",
    participants: [],
  };
}

export function defaultLocalState(): ChannelLocalState {
  return {};
}

export function defaultPHState(): ChannelPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<ChannelGlobalState>,
): ChannelGlobalState {
  return {
    ...defaultGlobalState(),
    ...(state || {}),
  } as ChannelGlobalState;
}

export function createLocalState(
  state?: Partial<ChannelLocalState>,
): ChannelLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as ChannelLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<ChannelGlobalState>,
  localState?: Partial<ChannelLocalState>,
): ChannelPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

/**
 * Creates a ChannelDocument with custom global and local state
 * This properly handles the PHBaseState requirements while allowing
 * document-specific state to be set.
 */
export function createChannelDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<ChannelGlobalState>;
    local?: Partial<ChannelLocalState>;
  }>,
): ChannelDocument {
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
