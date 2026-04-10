/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import type { Reducer, StateReducer } from "document-model";
import { isDocumentAction, createReducer } from "document-model";
import type { VoicePHState } from "document-models/voice/v1";

import { voiceConfigOperations } from "../src/reducers/config.js";
import { voiceVoiceOperations } from "../src/reducers/voice.js";
import { voiceSignalingOperations } from "../src/reducers/signaling.js";

import {
  SetChannelIdInputSchema,
  SetMaxParticipantsInputSchema,
  JoinVoiceInputSchema,
  LeaveVoiceInputSchema,
  MuteInputSchema,
  UnmuteInputSchema,
  DeafenInputSchema,
  UndeafenInputSchema,
  SendSignalInputSchema,
  ClearSignalsInputSchema,
} from "./schema/zod.js";

const stateReducer: StateReducer<VoicePHState> = (state, action, dispatch) => {
  if (isDocumentAction(action)) {
    return state;
  }
  switch (action.type) {
    case "SET_CHANNEL_ID": {
      SetChannelIdInputSchema().parse(action.input);

      voiceConfigOperations.setChannelIdOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "SET_MAX_PARTICIPANTS": {
      SetMaxParticipantsInputSchema().parse(action.input);

      voiceConfigOperations.setMaxParticipantsOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "JOIN_VOICE": {
      JoinVoiceInputSchema().parse(action.input);

      voiceVoiceOperations.joinVoiceOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "LEAVE_VOICE": {
      LeaveVoiceInputSchema().parse(action.input);

      voiceVoiceOperations.leaveVoiceOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "MUTE": {
      MuteInputSchema().parse(action.input);

      voiceVoiceOperations.muteOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "UNMUTE": {
      UnmuteInputSchema().parse(action.input);

      voiceVoiceOperations.unmuteOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "DEAFEN": {
      DeafenInputSchema().parse(action.input);

      voiceVoiceOperations.deafenOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "UNDEAFEN": {
      UndeafenInputSchema().parse(action.input);

      voiceVoiceOperations.undeafenOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "SEND_SIGNAL": {
      SendSignalInputSchema().parse(action.input);

      voiceSignalingOperations.sendSignalOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );

      break;
    }

    case "CLEAR_SIGNALS": {
      ClearSignalsInputSchema().parse(action.input);

      voiceSignalingOperations.clearSignalsOperation(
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

export const reducer: Reducer<VoicePHState> = createReducer(stateReducer);
