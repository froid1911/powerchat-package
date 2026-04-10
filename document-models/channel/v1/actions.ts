import { baseActions } from "document-model";
import {
  channelChannelActions,
  channelParticipantsActions,
} from "./gen/creators.js";

/** Actions for the Channel document model */

export const actions = {
  ...baseActions,
  ...channelChannelActions,
  ...channelParticipantsActions,
};
