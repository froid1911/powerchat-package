import { PHDocumentController } from "document-model";
import { Channel } from "../module.js";
import type { ChannelAction, ChannelPHState } from "./types.js";

export const ChannelController = PHDocumentController.forDocumentModel<
  ChannelPHState,
  ChannelAction
>(Channel);
