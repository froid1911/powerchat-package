import {
  DuplicateParticipantError,
  ParticipantNotFoundError,
} from "../../gen/participants/error.js";
import type { ChannelParticipantsOperations } from "document-models/channel/v1";

export const channelParticipantsOperations: ChannelParticipantsOperations = {
  addParticipantOperation(state, action) {
    const existing = state.participants.find((p) => p.id === action.input.id);
    if (existing) {
      throw new DuplicateParticipantError(
        `Participant ${action.input.id} already exists`,
      );
    }
    state.participants.push({
      id: action.input.id,
      name: action.input.name,
      avatar: action.input.avatar || null,
      role: action.input.role,
      joinedAt: action.input.joinedAt,
    });
  },
  removeParticipantOperation(state, action) {
    const index = state.participants.findIndex(
      (p) => p.id === action.input.participantId,
    );
    if (index === -1) {
      throw new ParticipantNotFoundError(
        `Participant ${action.input.participantId} not found`,
      );
    }
    state.participants.splice(index, 1);
  },
  updateParticipantRoleOperation(state, action) {
    const participant = state.participants.find(
      (p) => p.id === action.input.participantId,
    );
    if (!participant) {
      throw new ParticipantNotFoundError(
        `Participant ${action.input.participantId} not found`,
      );
    }
    participant.role = action.input.role;
  },
};
