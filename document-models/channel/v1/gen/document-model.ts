import type { DocumentModelGlobalState } from "document-model";

export const documentModel: DocumentModelGlobalState = {
  id: "powerchat/channel",
  name: "Channel",
  author: {
    name: "Powerhouse",
    website: "https://www.powerhouse.inc/",
  },
  extension: "chat",
  description:
    "Channel permissions, participants, and configuration for PowerChat.",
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
            "enum ChannelVisibility {\n  PUBLIC\n  PRIVATE\n}\n\nenum ParticipantRole {\n  OWNER\n  ADMIN\n  MEMBER\n  GUEST\n}\n\nenum ChannelType {\n  TEXT\n  VOICE\n}\n\ntype Participant {\n  id: OID!\n  name: String!\n  avatar: String\n  role: ParticipantRole!\n  joinedAt: DateTime!\n}\n\ntype ChannelState {\n  name: String\n  description: String\n  topic: String\n  channelType: ChannelType!\n  visibility: ChannelVisibility!\n  participants: [Participant!]!\n}",
          examples: [],
          initialValue:
            '{"name": null, "description": null, "topic": null, "channelType": "TEXT", "visibility": "PUBLIC", "participants": []}',
        },
      },
      modules: [
        {
          id: "mod-channel",
          name: "channel",
          description: "Channel metadata and settings operations",
          operations: [
            {
              id: "op-set-channel-name",
              name: "SET_CHANNEL_NAME",
              description: "Sets the name of the channel",
              schema: "input SetChannelNameInput {\n  name: String!\n}",
              template: "Sets the name of the channel",
              reducer: "state.name = action.input.name;",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "op-set-channel-description",
              name: "SET_CHANNEL_DESCRIPTION",
              description: "Sets the description of the channel",
              schema:
                "input SetChannelDescriptionInput {\n  description: String!\n}",
              template: "Sets the description of the channel",
              reducer: "state.description = action.input.description;",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "op-set-channel-visibility",
              name: "SET_CHANNEL_VISIBILITY",
              description: "Sets the channel visibility to public or private",
              schema:
                "input SetChannelVisibilityInput {\n  visibility: ChannelVisibility!\n}",
              template: "Sets the channel visibility to public or private",
              reducer: "state.visibility = action.input.visibility;",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "op-set-channel-topic",
              name: "SET_CHANNEL_TOPIC",
              description: "Sets the topic displayed in the channel header",
              schema: "input SetChannelTopicInput {\n  topic: String!\n}",
              template: "Sets the topic displayed in the channel header",
              reducer: "state.topic = action.input.topic;",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "op-set-channel-type",
              name: "SET_CHANNEL_TYPE",
              description: "Sets the channel type (text or voice)",
              schema:
                "input SetChannelTypeInput {\n  channelType: ChannelType!\n}",
              template: "Sets the channel type (text or voice)",
              reducer: "state.channelType = action.input.channelType;",
              errors: [],
              examples: [],
              scope: "global",
            },
          ],
        },
        {
          id: "mod-participants",
          name: "participants",
          description: "Participant management operations",
          operations: [
            {
              id: "op-add-participant",
              name: "ADD_PARTICIPANT",
              description: "Adds a new participant to the channel",
              schema:
                "input AddParticipantInput {\n  id: OID!\n  name: String!\n  avatar: String\n  role: ParticipantRole!\n  joinedAt: DateTime!\n}",
              template: "Adds a new participant to the channel",
              reducer:
                "const existing = state.participants.find(p => p.id === action.input.id);\nif (existing) {\n  throw new DuplicateParticipantError(`Participant ${action.input.id} already exists`);\n}\nstate.participants.push({\n  id: action.input.id,\n  name: action.input.name,\n  avatar: action.input.avatar || null,\n  role: action.input.role,\n  joinedAt: action.input.joinedAt,\n});",
              errors: [
                {
                  id: "err-duplicate-participant",
                  name: "DuplicateParticipantError",
                  code: "DUPLICATE_PARTICIPANT",
                  description: "Participant already exists in the channel",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-remove-participant",
              name: "REMOVE_PARTICIPANT",
              description: "Removes a participant from the channel",
              schema:
                "input RemoveParticipantInput {\n  participantId: OID!\n}",
              template: "Removes a participant from the channel",
              reducer:
                "const index = state.participants.findIndex(p => p.id === action.input.participantId);\nif (index === -1) {\n  throw new ParticipantNotFoundError(`Participant ${action.input.participantId} not found`);\n}\nstate.participants.splice(index, 1);",
              errors: [
                {
                  id: "err-participant-not-found-remove",
                  name: "ParticipantNotFoundError",
                  code: "PARTICIPANT_NOT_FOUND",
                  description: "Participant not found in the channel",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-update-participant-role",
              name: "UPDATE_PARTICIPANT_ROLE",
              description: "Updates the role of a participant",
              schema:
                "input UpdateParticipantRoleInput {\n  participantId: OID!\n  role: ParticipantRole!\n}",
              template: "Updates the role of a participant",
              reducer:
                "const participant = state.participants.find(p => p.id === action.input.participantId);\nif (!participant) {\n  throw new ParticipantNotFoundError(`Participant ${action.input.participantId} not found`);\n}\nparticipant.role = action.input.role;",
              errors: [
                {
                  id: "err-participant-not-found-role",
                  name: "ParticipantNotFoundError",
                  code: "PARTICIPANT_NOT_FOUND",
                  description: "Participant not found in the channel",
                  template: "",
                },
              ],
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
