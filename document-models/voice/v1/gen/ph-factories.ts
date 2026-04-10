/**
 * Factory methods for creating VoiceDocument instances
 */
import type { PHAuthState, PHDocumentState, PHBaseState } from "document-model";
import { createBaseState, defaultBaseState } from "document-model";
import type {
  VoiceDocument,
  VoiceGlobalState,
  VoiceLocalState,
  VoicePHState,
} from "./types.js";
import { utils } from "./utils.js";

export function defaultGlobalState(): VoiceGlobalState {
  return {
    channelId: null,
    activeParticipants: [],
    maxParticipants: null,
    signals: [],
  };
}

export function defaultLocalState(): VoiceLocalState {
  return {};
}

export function defaultPHState(): VoicePHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<VoiceGlobalState>,
): VoiceGlobalState {
  return {
    ...defaultGlobalState(),
    ...(state || {}),
  } as VoiceGlobalState;
}

export function createLocalState(
  state?: Partial<VoiceLocalState>,
): VoiceLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as VoiceLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<VoiceGlobalState>,
  localState?: Partial<VoiceLocalState>,
): VoicePHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

/**
 * Creates a VoiceDocument with custom global and local state
 * This properly handles the PHBaseState requirements while allowing
 * document-specific state to be set.
 */
export function createVoiceDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<VoiceGlobalState>;
    local?: Partial<VoiceLocalState>;
  }>,
): VoiceDocument {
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
