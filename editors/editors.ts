import type { EditorModule } from "document-model";
import { PowerChat } from "./power-chat/module.js";
import {
  PowerChatEditor,
  PowerChatVoiceEditor,
} from "./power-chat-editor/module.js";

export const editors: EditorModule[] = [
  PowerChat,
  PowerChatEditor,
  PowerChatVoiceEditor,
];
