import type { AttachmentInput } from "document-model";
import { createAction } from "document-model";
import {
  SendMessageInputSchema,
  EditMessageInputSchema,
  DeleteMessageInputSchema,
  PinMessageInputSchema,
  UnpinMessageInputSchema,
  AddReactionInputSchema,
  RemoveReactionInputSchema,
} from "../schema/zod.js";
import type {
  SendMessageInput,
  EditMessageInput,
  DeleteMessageInput,
  PinMessageInput,
  UnpinMessageInput,
  AddReactionInput,
  RemoveReactionInput,
} from "../types.js";
import type {
  SendMessageAction,
  EditMessageAction,
  DeleteMessageAction,
  PinMessageAction,
  UnpinMessageAction,
  AddReactionAction,
  RemoveReactionAction,
} from "./actions.js";

export const sendMessage = (
  input: SendMessageInput,
  attachments: AttachmentInput[],
) =>
  createAction<SendMessageAction>(
    "SEND_MESSAGE",
    { ...input },
    attachments,
    SendMessageInputSchema,
    "global",
  );

export const editMessage = (input: EditMessageInput) =>
  createAction<EditMessageAction>(
    "EDIT_MESSAGE",
    { ...input },
    undefined,
    EditMessageInputSchema,
    "global",
  );

export const deleteMessage = (input: DeleteMessageInput) =>
  createAction<DeleteMessageAction>(
    "DELETE_MESSAGE",
    { ...input },
    undefined,
    DeleteMessageInputSchema,
    "global",
  );

export const pinMessage = (input: PinMessageInput) =>
  createAction<PinMessageAction>(
    "PIN_MESSAGE",
    { ...input },
    undefined,
    PinMessageInputSchema,
    "global",
  );

export const unpinMessage = (input: UnpinMessageInput) =>
  createAction<UnpinMessageAction>(
    "UNPIN_MESSAGE",
    { ...input },
    undefined,
    UnpinMessageInputSchema,
    "global",
  );

export const addReaction = (input: AddReactionInput) =>
  createAction<AddReactionAction>(
    "ADD_REACTION",
    { ...input },
    undefined,
    AddReactionInputSchema,
    "global",
  );

export const removeReaction = (input: RemoveReactionInput) =>
  createAction<RemoveReactionAction>(
    "REMOVE_REACTION",
    { ...input },
    undefined,
    RemoveReactionInputSchema,
    "global",
  );
