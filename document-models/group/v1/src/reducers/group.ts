import type { GroupGroupOperations } from "document-models/group/v1";
import {
  ChannelAlreadyInGroupError,
  ChannelNotInGroupError,
} from "../../gen/group/error.js";

export const groupGroupOperations: GroupGroupOperations = {
  setGroupNameOperation(state, action) {
    state.name = action.input.name;
  },
  addChannelOperation(state, action) {
    if (state.channelIds.includes(action.input.channelId)) {
      throw new ChannelAlreadyInGroupError(
        `Channel ${action.input.channelId} already in group`,
      );
    }
    state.channelIds.push(action.input.channelId);
  },
  removeChannelOperation(state, action) {
    const index = state.channelIds.indexOf(action.input.channelId);
    if (index === -1) {
      throw new ChannelNotInGroupError(
        `Channel ${action.input.channelId} not in group`,
      );
    }
    state.channelIds.splice(index, 1);
  },
  reorderChannelsOperation(state, action) {
    state.channelIds = action.input.channelIds;
  },
};
