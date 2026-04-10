import { createAction } from "document-model";
import {
  SetChannelNameInputSchema,
  SetChannelDescriptionInputSchema,
  SetChannelVisibilityInputSchema,
  SetChannelTopicInputSchema,
  SetChannelTypeInputSchema,
} from "../schema/zod.js";
import type {
  SetChannelNameInput,
  SetChannelDescriptionInput,
  SetChannelVisibilityInput,
  SetChannelTopicInput,
  SetChannelTypeInput,
} from "../types.js";
import type {
  SetChannelNameAction,
  SetChannelDescriptionAction,
  SetChannelVisibilityAction,
  SetChannelTopicAction,
  SetChannelTypeAction,
} from "./actions.js";

export const setChannelName = (input: SetChannelNameInput) =>
  createAction<SetChannelNameAction>(
    "SET_CHANNEL_NAME",
    { ...input },
    undefined,
    SetChannelNameInputSchema,
    "global",
  );

export const setChannelDescription = (input: SetChannelDescriptionInput) =>
  createAction<SetChannelDescriptionAction>(
    "SET_CHANNEL_DESCRIPTION",
    { ...input },
    undefined,
    SetChannelDescriptionInputSchema,
    "global",
  );

export const setChannelVisibility = (input: SetChannelVisibilityInput) =>
  createAction<SetChannelVisibilityAction>(
    "SET_CHANNEL_VISIBILITY",
    { ...input },
    undefined,
    SetChannelVisibilityInputSchema,
    "global",
  );

export const setChannelTopic = (input: SetChannelTopicInput) =>
  createAction<SetChannelTopicAction>(
    "SET_CHANNEL_TOPIC",
    { ...input },
    undefined,
    SetChannelTopicInputSchema,
    "global",
  );

export const setChannelType = (input: SetChannelTypeInput) =>
  createAction<SetChannelTypeAction>(
    "SET_CHANNEL_TYPE",
    { ...input },
    undefined,
    SetChannelTypeInputSchema,
    "global",
  );
