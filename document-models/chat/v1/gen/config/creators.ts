import { createAction } from "document-model";
import { SetChannelIdInputSchema } from "../schema/zod.js";
import type { SetChannelIdInput } from "../types.js";
import type { SetChannelIdAction } from "./actions.js";

export const setChannelId = (input: SetChannelIdInput) =>
  createAction<SetChannelIdAction>(
    "SET_CHANNEL_ID",
    { ...input },
    undefined,
    SetChannelIdInputSchema,
    "global",
  );
