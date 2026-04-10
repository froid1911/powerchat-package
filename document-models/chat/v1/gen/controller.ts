import { PHDocumentController } from "document-model";
import { Chat } from "../module.js";
import type { ChatAction, ChatPHState } from "./types.js";

export const ChatController = PHDocumentController.forDocumentModel<
  ChatPHState,
  ChatAction
>(Chat);
