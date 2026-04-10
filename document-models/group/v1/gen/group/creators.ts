import { createAction } from "document-model";
import {
  SetGroupNameInputSchema,
  AddChannelInputSchema,
  RemoveChannelInputSchema,
  ReorderChannelsInputSchema,
} from "../schema/zod.js";
import type {
  SetGroupNameInput,
  AddChannelInput,
  RemoveChannelInput,
  ReorderChannelsInput,
} from "../types.js";
import type {
  SetGroupNameAction,
  AddChannelAction,
  RemoveChannelAction,
  ReorderChannelsAction,
} from "./actions.js";

export const setGroupName = (input: SetGroupNameInput) =>
  createAction<SetGroupNameAction>(
    "SET_GROUP_NAME",
    { ...input },
    undefined,
    SetGroupNameInputSchema,
    "global",
  );

export const addChannel = (input: AddChannelInput) =>
  createAction<AddChannelAction>(
    "ADD_CHANNEL",
    { ...input },
    undefined,
    AddChannelInputSchema,
    "global",
  );

export const removeChannel = (input: RemoveChannelInput) =>
  createAction<RemoveChannelAction>(
    "REMOVE_CHANNEL",
    { ...input },
    undefined,
    RemoveChannelInputSchema,
    "global",
  );

export const reorderChannels = (input: ReorderChannelsInput) =>
  createAction<ReorderChannelsAction>(
    "REORDER_CHANNELS",
    { ...input },
    undefined,
    ReorderChannelsInputSchema,
    "global",
  );
