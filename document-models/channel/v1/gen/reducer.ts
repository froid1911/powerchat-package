/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import type { Reducer, StateReducer } from "document-model";
import { isDocumentAction, createReducer } from "document-model";
import type { ChannelPHState } from "document-models/channel/v1";

import { channelChannelOperations } from "../src/reducers/channel.js";
import { channelParticipantsOperations } from "../src/reducers/participants.js";

import {
  SetChannelNameInputSchema,
  SetChannelDescriptionInputSchema,
  SetChannelVisibilityInputSchema,
  SetChannelTopicInputSchema,
  SetChannelTypeInputSchema,
  AddParticipantInputSchema,
  RemoveParticipantInputSchema,
  UpdateParticipantRoleInputSchema,
} from "./schema/zod.js";

const stateReducer: StateReducer<ChannelPHState> = (
  state,
  action,
  dispatch,
) => {
  if (isDocumentAction(action)) {
    return state;
  }
  switch (action.type) {
    case "SET_CHANNEL_NAME": {
      SetChannelNameInputSchema().parse(action.input);

      channelChannelOperations.setChannelNameOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "SET_CHANNEL_DESCRIPTION": {
      SetChannelDescriptionInputSchema().parse(action.input);

      channelChannelOperations.setChannelDescriptionOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "SET_CHANNEL_VISIBILITY": {
      SetChannelVisibilityInputSchema().parse(action.input);

      channelChannelOperations.setChannelVisibilityOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "SET_CHANNEL_TOPIC": {
      SetChannelTopicInputSchema().parse(action.input);

      channelChannelOperations.setChannelTopicOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "SET_CHANNEL_TYPE": {
      SetChannelTypeInputSchema().parse(action.input);

      channelChannelOperations.setChannelTypeOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "ADD_PARTICIPANT": {
      AddParticipantInputSchema().parse(action.input);

      channelParticipantsOperations.addParticipantOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "REMOVE_PARTICIPANT": {
      RemoveParticipantInputSchema().parse(action.input);

      channelParticipantsOperations.removeParticipantOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "UPDATE_PARTICIPANT_ROLE": {
      UpdateParticipantRoleInputSchema().parse(action.input);

      channelParticipantsOperations.updateParticipantRoleOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    default:
      return state;
  }
};

export const reducer: Reducer<ChannelPHState> = createReducer(stateReducer);
