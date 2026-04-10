/* eslint-disable @typescript-eslint/no-empty-object-type */
import * as z from "zod";
import type {
  AddParticipantInput,
  ChannelState,
  ChannelType,
  ChannelVisibility,
  Participant,
  ParticipantRole,
  RemoveParticipantInput,
  SetChannelDescriptionInput,
  SetChannelNameInput,
  SetChannelTopicInput,
  SetChannelTypeInput,
  SetChannelVisibilityInput,
  UpdateParticipantRoleInput,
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

export const ChannelTypeSchema = z.enum(["TEXT", "VOICE"]);

export const ChannelVisibilitySchema = z.enum(["PRIVATE", "PUBLIC"]);

export const ParticipantRoleSchema = z.enum([
  "ADMIN",
  "GUEST",
  "MEMBER",
  "OWNER",
]);

export function AddParticipantInputSchema(): z.ZodObject<
  Properties<AddParticipantInput>
> {
  return z.object({
    avatar: z.string().nullish(),
    id: z.string(),
    joinedAt: z.iso.datetime(),
    name: z.string(),
    role: ParticipantRoleSchema,
  });
}

export function ChannelStateSchema(): z.ZodObject<Properties<ChannelState>> {
  return z.object({
    __typename: z.literal("ChannelState").optional(),
    channelType: ChannelTypeSchema,
    description: z.string().nullish(),
    name: z.string().nullish(),
    participants: z.array(z.lazy(() => ParticipantSchema())),
    topic: z.string().nullish(),
    visibility: ChannelVisibilitySchema,
  });
}

export function ParticipantSchema(): z.ZodObject<Properties<Participant>> {
  return z.object({
    __typename: z.literal("Participant").optional(),
    avatar: z.string().nullish(),
    id: z.string(),
    joinedAt: z.iso.datetime(),
    name: z.string(),
    role: ParticipantRoleSchema,
  });
}

export function RemoveParticipantInputSchema(): z.ZodObject<
  Properties<RemoveParticipantInput>
> {
  return z.object({
    participantId: z.string(),
  });
}

export function SetChannelDescriptionInputSchema(): z.ZodObject<
  Properties<SetChannelDescriptionInput>
> {
  return z.object({
    description: z.string(),
  });
}

export function SetChannelNameInputSchema(): z.ZodObject<
  Properties<SetChannelNameInput>
> {
  return z.object({
    name: z.string(),
  });
}

export function SetChannelTopicInputSchema(): z.ZodObject<
  Properties<SetChannelTopicInput>
> {
  return z.object({
    topic: z.string(),
  });
}

export function SetChannelTypeInputSchema(): z.ZodObject<
  Properties<SetChannelTypeInput>
> {
  return z.object({
    channelType: ChannelTypeSchema,
  });
}

export function SetChannelVisibilityInputSchema(): z.ZodObject<
  Properties<SetChannelVisibilityInput>
> {
  return z.object({
    visibility: ChannelVisibilitySchema,
  });
}

export function UpdateParticipantRoleInputSchema(): z.ZodObject<
  Properties<UpdateParticipantRoleInput>
> {
  return z.object({
    participantId: z.string(),
    role: ParticipantRoleSchema,
  });
}
