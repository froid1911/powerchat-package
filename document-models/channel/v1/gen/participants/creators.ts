import { createAction } from "document-model";
import {
  AddParticipantInputSchema,
  RemoveParticipantInputSchema,
  UpdateParticipantRoleInputSchema,
} from "../schema/zod.js";
import type {
  AddParticipantInput,
  RemoveParticipantInput,
  UpdateParticipantRoleInput,
} from "../types.js";
import type {
  AddParticipantAction,
  RemoveParticipantAction,
  UpdateParticipantRoleAction,
} from "./actions.js";

export const addParticipant = (input: AddParticipantInput) =>
  createAction<AddParticipantAction>(
    "ADD_PARTICIPANT",
    { ...input },
    undefined,
    AddParticipantInputSchema,
    "global",
  );

export const removeParticipant = (input: RemoveParticipantInput) =>
  createAction<RemoveParticipantAction>(
    "REMOVE_PARTICIPANT",
    { ...input },
    undefined,
    RemoveParticipantInputSchema,
    "global",
  );

export const updateParticipantRole = (input: UpdateParticipantRoleInput) =>
  createAction<UpdateParticipantRoleAction>(
    "UPDATE_PARTICIPANT_ROLE",
    { ...input },
    undefined,
    UpdateParticipantRoleInputSchema,
    "global",
  );
