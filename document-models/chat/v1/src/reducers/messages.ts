import type { ChatMessagesOperations } from "document-models/chat/v1";
import {
  MessageNotFoundError,
  MessageAlreadyPinnedError,
  MessageNotPinnedError,
} from "../../gen/messages/error.js";

export const chatMessagesOperations: ChatMessagesOperations = {
  sendMessageOperation(state, action) {
    state.messages.push({
      id: action.input.id,
      authorId: action.input.authorId,
      content: action.input.content,
      timestamp: action.input.timestamp,
      edited: false,
      editedAt: null,
      replyToId: action.input.replyToId || null,
      reactions: [],
      attachments: (action.input.attachments || []).map((a) => ({
        id: a.id,
        type: a.type,
        url: a.url,
        title: a.title || null,
        description: a.description || null,
        thumbnailUrl: a.thumbnailUrl || null,
      })),
    });
  },
  editMessageOperation(state, action) {
    const message = state.messages.find((m) => m.id === action.input.messageId);
    if (!message) {
      throw new MessageNotFoundError(
        `Message ${action.input.messageId} not found`,
      );
    }
    message.content = action.input.content;
    message.edited = true;
    message.editedAt = action.input.editedAt;
  },
  deleteMessageOperation(state, action) {
    const index = state.messages.findIndex(
      (m) => m.id === action.input.messageId,
    );
    if (index === -1) {
      throw new MessageNotFoundError(
        `Message ${action.input.messageId} not found`,
      );
    }
    const pinnedIndex = state.pinnedMessageIds.indexOf(action.input.messageId);
    if (pinnedIndex !== -1) {
      state.pinnedMessageIds.splice(pinnedIndex, 1);
    }
    state.messages.splice(index, 1);
  },
  pinMessageOperation(state, action) {
    const message = state.messages.find((m) => m.id === action.input.messageId);
    if (!message) {
      throw new MessageNotFoundError(
        `Message ${action.input.messageId} not found`,
      );
    }
    if (state.pinnedMessageIds.includes(action.input.messageId)) {
      throw new MessageAlreadyPinnedError(
        `Message ${action.input.messageId} is already pinned`,
      );
    }
    state.pinnedMessageIds.push(action.input.messageId);
  },
  unpinMessageOperation(state, action) {
    const index = state.pinnedMessageIds.indexOf(action.input.messageId);
    if (index === -1) {
      throw new MessageNotPinnedError(
        `Message ${action.input.messageId} is not pinned`,
      );
    }
    state.pinnedMessageIds.splice(index, 1);
  },
  addReactionOperation(state, action) {
    const message = state.messages.find((m) => m.id === action.input.messageId);
    if (!message) {
      throw new MessageNotFoundError(
        `Message ${action.input.messageId} not found`,
      );
    }
    const existingReaction = message.reactions.find(
      (r) => r.emoji === action.input.emoji,
    );
    if (existingReaction) {
      if (
        !existingReaction.participantIds.includes(action.input.participantId)
      ) {
        existingReaction.participantIds.push(action.input.participantId);
      }
    } else {
      message.reactions.push({
        id: action.input.id,
        emoji: action.input.emoji,
        participantIds: [action.input.participantId],
      });
    }
  },
  removeReactionOperation(state, action) {
    const message = state.messages.find((m) => m.id === action.input.messageId);
    if (!message) {
      throw new MessageNotFoundError(
        `Message ${action.input.messageId} not found`,
      );
    }
    const reaction = message.reactions.find(
      (r) => r.emoji === action.input.emoji,
    );
    if (reaction) {
      const pidIndex = reaction.participantIds.indexOf(
        action.input.participantId,
      );
      if (pidIndex !== -1) {
        reaction.participantIds.splice(pidIndex, 1);
      }
      if (reaction.participantIds.length === 0) {
        const rIndex = message.reactions.indexOf(reaction);
        message.reactions.splice(rIndex, 1);
      }
    }
  },
};
