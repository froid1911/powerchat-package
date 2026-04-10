import { createAction } from "document-model";
import {
  SetChannelIdInputSchema,
  SetMaxParticipantsInputSchema,
} from "../schema/zod.js";
import type { SetChannelIdInput, SetMaxParticipantsInput } from "../types.js";
import type {
  SetChannelIdAction,
  SetMaxParticipantsAction,
} from "./actions.js";

export const setChannelId = (input: SetChannelIdInput) =>
  createAction<SetChannelIdAction>(
    "SET_CHANNEL_ID",
    { ...input },
    undefined,
    SetChannelIdInputSchema,
    "global",
  );

export const setMaxParticipants = (input: SetMaxParticipantsInput) =>
  createAction<SetMaxParticipantsAction>(
    "SET_MAX_PARTICIPANTS",
    { ...input },
    undefined,
    SetMaxParticipantsInputSchema,
    "global",
  );
