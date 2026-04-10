import { createAction } from "document-model";
import {
  SendSignalInputSchema,
  ClearSignalsInputSchema,
} from "../schema/zod.js";
import type { SendSignalInput, ClearSignalsInput } from "../types.js";
import type { SendSignalAction, ClearSignalsAction } from "./actions.js";

export const sendSignal = (input: SendSignalInput) =>
  createAction<SendSignalAction>(
    "SEND_SIGNAL",
    { ...input },
    undefined,
    SendSignalInputSchema,
    "global",
  );

export const clearSignals = (input: ClearSignalsInput) =>
  createAction<ClearSignalsAction>(
    "CLEAR_SIGNALS",
    { ...input },
    undefined,
    ClearSignalsInputSchema,
    "global",
  );
