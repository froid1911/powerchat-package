/* eslint-disable @typescript-eslint/no-empty-object-type */
import * as z from "zod";
import type {
  ClearSignalsInput,
  DeafenInput,
  JoinVoiceInput,
  LeaveVoiceInput,
  MuteInput,
  SendSignalInput,
  SetChannelIdInput,
  SetMaxParticipantsInput,
  Signal,
  UndeafenInput,
  UnmuteInput,
  VoiceParticipant,
  VoiceState,
} from "./types.js";

type Properties<T> = Required<{
  [K in keyof T]: z.ZodType<T[K]>;
}>;

type definedNonNullAny = {};

export const isDefinedNonNullAny = (v: any): v is definedNonNullAny =>
  v !== undefined && v !== null;

export const definedNonNullAnySchema = z
  .any()
  .refine((v) => isDefinedNonNullAny(v));

export function ClearSignalsInputSchema(): z.ZodObject<
  Properties<ClearSignalsInput>
> {
  return z.object({
    peerId: z.string(),
  });
}

export function DeafenInputSchema(): z.ZodObject<Properties<DeafenInput>> {
  return z.object({
    participantId: z.string(),
  });
}

export function JoinVoiceInputSchema(): z.ZodObject<
  Properties<JoinVoiceInput>
> {
  return z.object({
    avatar: z.string().nullish(),
    id: z.string(),
    joinedAt: z.iso.datetime(),
    name: z.string(),
  });
}

export function LeaveVoiceInputSchema(): z.ZodObject<
  Properties<LeaveVoiceInput>
> {
  return z.object({
    participantId: z.string(),
  });
}

export function MuteInputSchema(): z.ZodObject<Properties<MuteInput>> {
  return z.object({
    participantId: z.string(),
  });
}

export function SendSignalInputSchema(): z.ZodObject<
  Properties<SendSignalInput>
> {
  return z.object({
    data: z.string(),
    fromPeerId: z.string(),
    id: z.string(),
    signalType: z.string(),
    timestamp: z.iso.datetime(),
    toPeerId: z.string(),
  });
}

export function SetChannelIdInputSchema(): z.ZodObject<
  Properties<SetChannelIdInput>
> {
  return z.object({
    channelId: z.string(),
  });
}

export function SetMaxParticipantsInputSchema(): z.ZodObject<
  Properties<SetMaxParticipantsInput>
> {
  return z.object({
    maxParticipants: z.number().nullish(),
  });
}

export function SignalSchema(): z.ZodObject<Properties<Signal>> {
  return z.object({
    __typename: z.literal("Signal").optional(),
    data: z.string(),
    fromPeerId: z.string(),
    id: z.string(),
    signalType: z.string(),
    timestamp: z.iso.datetime(),
    toPeerId: z.string(),
  });
}

export function UndeafenInputSchema(): z.ZodObject<Properties<UndeafenInput>> {
  return z.object({
    participantId: z.string(),
  });
}

export function UnmuteInputSchema(): z.ZodObject<Properties<UnmuteInput>> {
  return z.object({
    participantId: z.string(),
  });
}

export function VoiceParticipantSchema(): z.ZodObject<
  Properties<VoiceParticipant>
> {
  return z.object({
    __typename: z.literal("VoiceParticipant").optional(),
    avatar: z.string().nullish(),
    id: z.string(),
    isDeafened: z.boolean(),
    isMuted: z.boolean(),
    joinedAt: z.iso.datetime(),
    name: z.string(),
  });
}

export function VoiceStateSchema(): z.ZodObject<Properties<VoiceState>> {
  return z.object({
    __typename: z.literal("VoiceState").optional(),
    activeParticipants: z.array(z.lazy(() => VoiceParticipantSchema())),
    channelId: z.string().nullish(),
    maxParticipants: z.number().nullish(),
    signals: z.array(z.lazy(() => SignalSchema())),
  });
}
