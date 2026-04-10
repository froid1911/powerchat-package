import type { DocumentModelGlobalState } from "document-model";

export const documentModel: DocumentModelGlobalState = {
  id: "powerchat/chat",
  name: "Chat",
  author: {
    name: "Powerhouse",
    website: "https://www.powerhouse.inc/",
  },
  extension: "pchat",
  description:
    "Chat message history for a PowerChat channel. Contains messages, reactions, and pins.",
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
            "enum AttachmentType {\n  IMAGE\n  GIF\n  LINK\n  FILE\n}\n\ntype Reaction {\n  id: OID!\n  emoji: String!\n  participantIds: [OID!]!\n}\n\ntype Attachment {\n  id: OID!\n  type: AttachmentType!\n  url: URL!\n  title: String\n  description: String\n  thumbnailUrl: String\n}\n\ntype Message {\n  id: OID!\n  authorId: OID!\n  content: String!\n  timestamp: DateTime!\n  edited: Boolean!\n  editedAt: DateTime\n  replyToId: OID\n  reactions: [Reaction!]!\n  attachments: [Attachment!]!\n}\n\ntype ChatState {\n  channelId: PHID\n  messages: [Message!]!\n  pinnedMessageIds: [String!]!\n}",
          examples: [],
          initialValue:
            '{"channelId": null, "messages": [], "pinnedMessageIds": []}',
        },
      },
      modules: [
        {
          id: "mod-config",
          name: "config",
          description: "Chat configuration operations",
          operations: [
            {
              id: "op-set-channel-id",
              name: "SET_CHANNEL_ID",
              description: "Links this chat to a channel document",
              schema: "input SetChannelIdInput {\n  channelId: PHID!\n}",
              template: "Links this chat to a channel document",
              reducer: "state.channelId = action.input.channelId;",
              errors: [],
              examples: [],
              scope: "global",
            },
          ],
        },
        {
          id: "mod-messages",
          name: "messages",
          description: "Message CRUD, pinning, and reaction operations",
          operations: [
            {
              id: "op-send-message",
              name: "SEND_MESSAGE",
              description: "Sends a new message to the chat",
              schema:
                "input AttachmentInput {\n  id: OID!\n  type: AttachmentType!\n  url: URL!\n  title: String\n  description: String\n  thumbnailUrl: String\n}\n\ninput SendMessageInput {\n  id: OID!\n  authorId: OID!\n  content: String!\n  timestamp: DateTime!\n  replyToId: OID\n  attachments: [AttachmentInput!]\n}",
              template: "Sends a new message to the chat",
              reducer:
                "state.messages.push({\n  id: action.input.id,\n  authorId: action.input.authorId,\n  content: action.input.content,\n  timestamp: action.input.timestamp,\n  edited: false,\n  editedAt: null,\n  replyToId: action.input.replyToId || null,\n  reactions: [],\n  attachments: (action.input.attachments || []).map(a => ({\n    id: a.id,\n    type: a.type,\n    url: a.url,\n    title: a.title || null,\n    description: a.description || null,\n    thumbnailUrl: a.thumbnailUrl || null,\n  })),\n});",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "op-edit-message",
              name: "EDIT_MESSAGE",
              description: "Edits an existing message",
              schema:
                "input EditMessageInput {\n  messageId: OID!\n  content: String!\n  editedAt: DateTime!\n}",
              template: "Edits an existing message",
              reducer:
                "const message = state.messages.find(m => m.id === action.input.messageId);\nif (!message) {\n  throw new MessageNotFoundError(`Message ${action.input.messageId} not found`);\n}\nmessage.content = action.input.content;\nmessage.edited = true;\nmessage.editedAt = action.input.editedAt;",
              errors: [
                {
                  id: "err-msg-not-found-edit",
                  name: "MessageNotFoundError",
                  code: "MESSAGE_NOT_FOUND",
                  description: "Message not found",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-delete-message",
              name: "DELETE_MESSAGE",
              description: "Deletes a message",
              schema: "input DeleteMessageInput {\n  messageId: OID!\n}",
              template: "Deletes a message",
              reducer:
                "const index = state.messages.findIndex(m => m.id === action.input.messageId);\nif (index === -1) {\n  throw new MessageNotFoundError(`Message ${action.input.messageId} not found`);\n}\nconst pinnedIndex = state.pinnedMessageIds.indexOf(action.input.messageId);\nif (pinnedIndex !== -1) {\n  state.pinnedMessageIds.splice(pinnedIndex, 1);\n}\nstate.messages.splice(index, 1);",
              errors: [
                {
                  id: "err-msg-not-found-delete",
                  name: "MessageNotFoundError",
                  code: "MESSAGE_NOT_FOUND",
                  description: "Message not found",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-pin-message",
              name: "PIN_MESSAGE",
              description: "Pins a message",
              schema: "input PinMessageInput {\n  messageId: OID!\n}",
              template: "Pins a message",
              reducer:
                "const message = state.messages.find(m => m.id === action.input.messageId);\nif (!message) {\n  throw new MessageNotFoundError(`Message ${action.input.messageId} not found`);\n}\nif (state.pinnedMessageIds.includes(action.input.messageId)) {\n  throw new MessageAlreadyPinnedError(`Message ${action.input.messageId} is already pinned`);\n}\nstate.pinnedMessageIds.push(action.input.messageId);",
              errors: [
                {
                  id: "err-msg-not-found-pin",
                  name: "MessageNotFoundError",
                  code: "MESSAGE_NOT_FOUND",
                  description: "Message not found",
                  template: "",
                },
                {
                  id: "err-msg-already-pinned",
                  name: "MessageAlreadyPinnedError",
                  code: "MESSAGE_ALREADY_PINNED",
                  description: "Message is already pinned",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-unpin-message",
              name: "UNPIN_MESSAGE",
              description: "Unpins a message",
              schema: "input UnpinMessageInput {\n  messageId: OID!\n}",
              template: "Unpins a message",
              reducer:
                "const index = state.pinnedMessageIds.indexOf(action.input.messageId);\nif (index === -1) {\n  throw new MessageNotPinnedError(`Message ${action.input.messageId} is not pinned`);\n}\nstate.pinnedMessageIds.splice(index, 1);",
              errors: [
                {
                  id: "err-msg-not-pinned",
                  name: "MessageNotPinnedError",
                  code: "MESSAGE_NOT_PINNED",
                  description: "Message is not pinned",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-add-reaction",
              name: "ADD_REACTION",
              description: "Adds an emoji reaction",
              schema:
                "input AddReactionInput {\n  id: OID!\n  messageId: OID!\n  emoji: String!\n  participantId: OID!\n}",
              template: "Adds an emoji reaction",
              reducer:
                "const message = state.messages.find(m => m.id === action.input.messageId);\nif (!message) {\n  throw new MessageNotFoundError(`Message ${action.input.messageId} not found`);\n}\nconst existingReaction = message.reactions.find(r => r.emoji === action.input.emoji);\nif (existingReaction) {\n  if (!existingReaction.participantIds.includes(action.input.participantId)) {\n    existingReaction.participantIds.push(action.input.participantId);\n  }\n} else {\n  message.reactions.push({\n    id: action.input.id,\n    emoji: action.input.emoji,\n    participantIds: [action.input.participantId],\n  });\n}",
              errors: [
                {
                  id: "err-msg-not-found-react",
                  name: "MessageNotFoundError",
                  code: "MESSAGE_NOT_FOUND",
                  description: "Message not found",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-remove-reaction",
              name: "REMOVE_REACTION",
              description: "Removes an emoji reaction",
              schema:
                "input RemoveReactionInput {\n  messageId: OID!\n  emoji: String!\n  participantId: OID!\n}",
              template: "Removes an emoji reaction",
              reducer:
                "const message = state.messages.find(m => m.id === action.input.messageId);\nif (!message) {\n  throw new MessageNotFoundError(`Message ${action.input.messageId} not found`);\n}\nconst reaction = message.reactions.find(r => r.emoji === action.input.emoji);\nif (reaction) {\n  const pidIndex = reaction.participantIds.indexOf(action.input.participantId);\n  if (pidIndex !== -1) {\n    reaction.participantIds.splice(pidIndex, 1);\n  }\n  if (reaction.participantIds.length === 0) {\n    const rIndex = message.reactions.indexOf(reaction);\n    message.reactions.splice(rIndex, 1);\n  }\n}",
              errors: [
                {
                  id: "err-msg-not-found-unreact",
                  name: "MessageNotFoundError",
                  code: "MESSAGE_NOT_FOUND",
                  description: "Message not found",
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
