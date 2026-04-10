import type { ChannelChannelOperations } from "document-models/channel/v1";

export const channelChannelOperations: ChannelChannelOperations = {
  setChannelNameOperation(state, action) {
    state.name = action.input.name;
  },
  setChannelDescriptionOperation(state, action) {
    state.description = action.input.description;
  },
  setChannelVisibilityOperation(state, action) {
    state.visibility = action.input.visibility;
  },
  setChannelTopicOperation(state, action) {
    state.topic = action.input.topic;
  },
  setChannelTypeOperation(state, action) {
    state.channelType = action.input.channelType;
  },
};
