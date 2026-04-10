export type ErrorCode = "ChannelAlreadyInGroupError" | "ChannelNotInGroupError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class ChannelAlreadyInGroupError extends Error implements ReducerError {
  errorCode = "ChannelAlreadyInGroupError" as ErrorCode;
  constructor(message = "ChannelAlreadyInGroupError") {
    super(message);
  }
}

export class ChannelNotInGroupError extends Error implements ReducerError {
  errorCode = "ChannelNotInGroupError" as ErrorCode;
  constructor(message = "ChannelNotInGroupError") {
    super(message);
  }
}

export const errors = {
  AddChannel: { ChannelAlreadyInGroupError },
  RemoveChannel: { ChannelNotInGroupError },
};
