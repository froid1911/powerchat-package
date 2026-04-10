import type { ChatConfigAction } from "./config/actions.js";
import type { ChatMessagesAction } from "./messages/actions.js";

export * from "./config/actions.js";
export * from "./messages/actions.js";

export type ChatAction = ChatConfigAction | ChatMessagesAction;
