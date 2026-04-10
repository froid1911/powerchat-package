/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import type { Reducer, StateReducer } from "document-model";
import { isDocumentAction, createReducer } from "document-model";
import type { GroupPHState } from "document-models/group/v1";

import { groupGroupOperations } from "../src/reducers/group.js";

import {
  SetGroupNameInputSchema,
  AddChannelInputSchema,
  RemoveChannelInputSchema,
  ReorderChannelsInputSchema,
} from "./schema/zod.js";

const stateReducer: StateReducer<GroupPHState> = (state, action, dispatch) => {
  if (isDocumentAction(action)) {
    return state;
  }
  switch (action.type) {
    case "SET_GROUP_NAME": {
      SetGroupNameInputSchema().parse(action.input);

      groupGroupOperations.setGroupNameOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "ADD_CHANNEL": {
      AddChannelInputSchema().parse(action.input);

      groupGroupOperations.addChannelOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "REMOVE_CHANNEL": {
      RemoveChannelInputSchema().parse(action.input);

      groupGroupOperations.removeChannelOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "REORDER_CHANNELS": {
      ReorderChannelsInputSchema().parse(action.input);

      groupGroupOperations.reorderChannelsOperation(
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

export const reducer: Reducer<GroupPHState> = createReducer(stateReducer);
