import type { ChatConfigOperations } from "document-models/chat/v1";

export const chatConfigOperations: ChatConfigOperations = {
  setChannelIdOperation(state, action) {
    state.channelId = action.input.channelId;
  },
};
