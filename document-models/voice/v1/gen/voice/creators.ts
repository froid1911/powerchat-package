import { createAction } from "document-model";
import {
  JoinVoiceInputSchema,
  LeaveVoiceInputSchema,
  MuteInputSchema,
  UnmuteInputSchema,
  DeafenInputSchema,
  UndeafenInputSchema,
} from "../schema/zod.js";
import type {
  JoinVoiceInput,
  LeaveVoiceInput,
  MuteInput,
  UnmuteInput,
  DeafenInput,
  UndeafenInput,
} from "../types.js";
import type {
  JoinVoiceAction,
  LeaveVoiceAction,
  MuteAction,
  UnmuteAction,
  DeafenAction,
  UndeafenAction,
} from "./actions.js";

export const joinVoice = (input: JoinVoiceInput) =>
  createAction<JoinVoiceAction>(
    "JOIN_VOICE",
    { ...input },
    undefined,
    JoinVoiceInputSchema,
    "global",
  );

export const leaveVoice = (input: LeaveVoiceInput) =>
  createAction<LeaveVoiceAction>(
    "LEAVE_VOICE",
    { ...input },
    undefined,
    LeaveVoiceInputSchema,
    "global",
  );

export const mute = (input: MuteInput) =>
  createAction<MuteAction>(
    "MUTE",
    { ...input },
    undefined,
    MuteInputSchema,
    "global",
  );

export const unmute = (input: UnmuteInput) =>
  createAction<UnmuteAction>(
    "UNMUTE",
    { ...input },
    undefined,
    UnmuteInputSchema,
    "global",
  );

export const deafen = (input: DeafenInput) =>
  createAction<DeafenAction>(
    "DEAFEN",
    { ...input },
    undefined,
    DeafenInputSchema,
    "global",
  );

export const undeafen = (input: UndeafenInput) =>
  createAction<UndeafenAction>(
    "UNDEAFEN",
    { ...input },
    undefined,
    UndeafenInputSchema,
    "global",
  );
