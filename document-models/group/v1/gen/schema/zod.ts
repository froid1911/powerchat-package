/* eslint-disable @typescript-eslint/no-empty-object-type */
import * as z from "zod";
import type {
  AddChannelInput,
  GroupState,
  RemoveChannelInput,
  ReorderChannelsInput,
  SetGroupNameInput,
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

export function AddChannelInputSchema(): z.ZodObject<
  Properties<AddChannelInput>
> {
  return z.object({
    channelId: z.string(),
  });
}

export function GroupStateSchema(): z.ZodObject<Properties<GroupState>> {
  return z.object({
    __typename: z.literal("GroupState").optional(),
    channelIds: z.array(z.string()),
    name: z.string().nullish(),
  });
}

export function RemoveChannelInputSchema(): z.ZodObject<
  Properties<RemoveChannelInput>
> {
  return z.object({
    channelId: z.string(),
  });
}

export function ReorderChannelsInputSchema(): z.ZodObject<
  Properties<ReorderChannelsInput>
> {
  return z.object({
    channelIds: z.array(z.string()),
  });
}

export function SetGroupNameInputSchema(): z.ZodObject<
  Properties<SetGroupNameInput>
> {
  return z.object({
    name: z.string(),
  });
}
