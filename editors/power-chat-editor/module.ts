import type { EditorModule } from "document-model";
import { lazy } from "react";

/** Chat editor for text channels */
export const PowerChatEditor: EditorModule = {
  Component: lazy(() => import("./editor.js")),
  documentTypes: ["powerchat/chat"],
  config: {
    id: "power-chat-editor",
    name: "PowerChat Editor",
  },
};

/** Voice editor for voice channels */
export const PowerChatVoiceEditor: EditorModule = {
  Component: lazy(() => import("./voice-editor.js")),
  documentTypes: ["powerchat/voice"],
  config: {
    id: "power-chat-voice-editor",
    name: "PowerChat Voice",
  },
};
