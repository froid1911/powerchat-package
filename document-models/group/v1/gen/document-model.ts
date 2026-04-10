import type { DocumentModelGlobalState } from "document-model";

export const documentModel: DocumentModelGlobalState = {
  id: "powerchat/group",
  name: "Group",
  author: {
    name: "Powerhouse",
    website: "https://www.powerhouse.inc/",
  },
  extension: "pgrp",
  description:
    "A channel group that organizes and orders channels in the PowerChat sidebar.",
  specifications: [
    {
      state: {
        local: {
          schema: "",
          examples: [],
          initialValue: "",
        },
        global: {
          schema:
            "type GroupState {\n  name: String\n  channelIds: [PHID!]!\n}",
          examples: [],
          initialValue: '{"name": null, "channelIds": []}',
        },
      },
      modules: [
        {
          id: "mod-group",
          name: "group",
          description: "Group management operations",
          operations: [
            {
              id: "op-set-group-name",
              name: "SET_GROUP_NAME",
              description: "Sets the group name",
              schema: "input SetGroupNameInput {\n  name: String!\n}",
              template: "Sets the group name",
              reducer: "state.name = action.input.name;",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "op-add-channel",
              name: "ADD_CHANNEL",
              description: "Adds a channel to this group",
              schema: "input AddChannelInput {\n  channelId: PHID!\n}",
              template: "Adds a channel to this group",
              reducer:
                "if (state.channelIds.includes(action.input.channelId)) {\n  throw new ChannelAlreadyInGroupError(`Channel ${action.input.channelId} already in group`);\n}\nstate.channelIds.push(action.input.channelId);",
              errors: [
                {
                  id: "err-channel-already",
                  name: "ChannelAlreadyInGroupError",
                  code: "CHANNEL_ALREADY_IN_GROUP",
                  description: "Channel is already in this group",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-remove-channel",
              name: "REMOVE_CHANNEL",
              description: "Removes a channel from this group",
              schema: "input RemoveChannelInput {\n  channelId: PHID!\n}",
              template: "Removes a channel from this group",
              reducer:
                "const index = state.channelIds.indexOf(action.input.channelId);\nif (index === -1) {\n  throw new ChannelNotInGroupError(`Channel ${action.input.channelId} not in group`);\n}\nstate.channelIds.splice(index, 1);",
              errors: [
                {
                  id: "err-channel-not-in",
                  name: "ChannelNotInGroupError",
                  code: "CHANNEL_NOT_IN_GROUP",
                  description: "Channel is not in this group",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-reorder-channels",
              name: "REORDER_CHANNELS",
              description: "Reorders channels within the group",
              schema: "input ReorderChannelsInput {\n  channelIds: [PHID!]!\n}",
              template: "Reorders channels within the group",
              reducer: "state.channelIds = action.input.channelIds;",
              errors: [],
              examples: [],
              scope: "global",
            },
          ],
        },
      ],
      version: 1,
      changeLog: [],
    },
  ],
};
