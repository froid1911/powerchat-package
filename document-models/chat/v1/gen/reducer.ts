/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import type { Reducer, StateReducer } from "document-model";
import { isDocumentAction, createReducer } from "document-model";
import type { ChatPHState } from "document-models/chat/v1";

import { chatConfigOperations } from "../src/reducers/config.js";
import { chatMessagesOperations } from "../src/reducers/messages.js";

import {
  SetChannelIdInputSchema,
  SendMessageInputSchema,
  EditMessageInputSchema,
  DeleteMessageInputSchema,
  PinMessageInputSchema,
  UnpinMessageInputSchema,
  AddReactionInputSchema,
  RemoveReactionInputSchema,
} from "./schema/zod.js";

const stateReducer: StateReducer<ChatPHState> = (state, action, dispatch) => {
  if (isDocumentAction(action)) {
    return state;
  }
  switch (action.type) {
    case "SET_CHANNEL_ID": {
      SetChannelIdInputSchema().parse(action.input);

      chatConfigOperations.setChannelIdOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "SEND_MESSAGE": {
      SendMessageInputSchema().parse(action.input);

      chatMessagesOperations.sendMessageOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "EDIT_MESSAGE": {
      EditMessageInputSchema().parse(action.input);

      chatMessagesOperations.editMessageOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "DELETE_MESSAGE": {
      DeleteMessageInputSchema().parse(action.input);

      chatMessagesOperations.deleteMessageOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "PIN_MESSAGE": {
      PinMessageInputSchema().parse(action.input);

      chatMessagesOperations.pinMessageOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "UNPIN_MESSAGE": {
      UnpinMessageInputSchema().parse(action.input);

      chatMessagesOperations.unpinMessageOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "ADD_REACTION": {
      AddReactionInputSchema().parse(action.input);

      chatMessagesOperations.addReactionOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "REMOVE_REACTION": {
      RemoveReactionInputSchema().parse(action.input);

      chatMessagesOperations.removeReactionOperation(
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

export const reducer: Reducer<ChatPHState> = createReducer(stateReducer);
