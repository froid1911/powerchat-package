/* eslint-disable @typescript-eslint/no-empty-object-type */
import * as z from "zod";
import type {
  AddReactionInput,
  Attachment,
  AttachmentInput,
  AttachmentType,
  ChatState,
  DeleteMessageInput,
  EditMessageInput,
  Message,
  PinMessageInput,
  Reaction,
  RemoveReactionInput,
  SendMessageInput,
  SetChannelIdInput,
  UnpinMessageInput,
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

export const AttachmentTypeSchema = z.enum(["FILE", "GIF", "IMAGE", "LINK"]);

export function AddReactionInputSchema(): z.ZodObject<
  Properties<AddReactionInput>
> {
  return z.object({
    emoji: z.string(),
    id: z.string(),
    messageId: z.string(),
    participantId: z.string(),
  });
}

export function AttachmentSchema(): z.ZodObject<Properties<Attachment>> {
  return z.object({
    __typename: z.literal("Attachment").optional(),
    description: z.string().nullish(),
    id: z.string(),
    thumbnailUrl: z.string().nullish(),
    title: z.string().nullish(),
    type: AttachmentTypeSchema,
    url: z.url(),
  });
}

export function AttachmentInputSchema(): z.ZodObject<
  Properties<AttachmentInput>
> {
  return z.object({
    description: z.string().nullish(),
    id: z.string(),
    thumbnailUrl: z.string().nullish(),
    title: z.string().nullish(),
    type: AttachmentTypeSchema,
    url: z.url(),
  });
}

export function ChatStateSchema(): z.ZodObject<Properties<ChatState>> {
  return z.object({
    __typename: z.literal("ChatState").optional(),
    channelId: z.string().nullish(),
    messages: z.array(z.lazy(() => MessageSchema())),
    pinnedMessageIds: z.array(z.string()),
  });
}

export function DeleteMessageInputSchema(): z.ZodObject<
  Properties<DeleteMessageInput>
> {
  return z.object({
    messageId: z.string(),
  });
}

export function EditMessageInputSchema(): z.ZodObject<
  Properties<EditMessageInput>
> {
  return z.object({
    content: z.string(),
    editedAt: z.iso.datetime(),
    messageId: z.string(),
  });
}

export function MessageSchema(): z.ZodObject<Properties<Message>> {
  return z.object({
    __typename: z.literal("Message").optional(),
    attachments: z.array(z.lazy(() => AttachmentSchema())),
    authorId: z.string(),
    content: z.string(),
    edited: z.boolean(),
    editedAt: z.iso.datetime().nullish(),
    id: z.string(),
    reactions: z.array(z.lazy(() => ReactionSchema())),
    replyToId: z.string().nullish(),
    timestamp: z.iso.datetime(),
  });
}

export function PinMessageInputSchema(): z.ZodObject<
  Properties<PinMessageInput>
> {
  return z.object({
    messageId: z.string(),
  });
}

export function ReactionSchema(): z.ZodObject<Properties<Reaction>> {
  return z.object({
    __typename: z.literal("Reaction").optional(),
    emoji: z.string(),
    id: z.string(),
    participantIds: z.array(z.string()),
  });
}

export function RemoveReactionInputSchema(): z.ZodObject<
  Properties<RemoveReactionInput>
> {
  return z.object({
    emoji: z.string(),
    messageId: z.string(),
    participantId: z.string(),
  });
}

export function SendMessageInputSchema(): z.ZodObject<
  Properties<SendMessageInput>
> {
  return z.object({
    attachments: z.array(z.lazy(() => AttachmentInputSchema())).nullish(),
    authorId: z.string(),
    content: z.string(),
    id: z.string(),
    replyToId: z.string().nullish(),
    timestamp: z.iso.datetime(),
  });
}

export function SetChannelIdInputSchema(): z.ZodObject<
  Properties<SetChannelIdInput>
> {
  return z.object({
    channelId: z.string(),
  });
}

export function UnpinMessageInputSchema(): z.ZodObject<
  Properties<UnpinMessageInput>
> {
  return z.object({
    messageId: z.string(),
  });
}
