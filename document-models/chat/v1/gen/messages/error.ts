export type ErrorCode =
  | "MessageNotFoundError"
  | "MessageAlreadyPinnedError"
  | "MessageNotPinnedError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class MessageNotFoundError extends Error implements ReducerError {
  errorCode = "MessageNotFoundError" as ErrorCode;
  constructor(message = "MessageNotFoundError") {
    super(message);
  }
}

export class MessageAlreadyPinnedError extends Error implements ReducerError {
  errorCode = "MessageAlreadyPinnedError" as ErrorCode;
  constructor(message = "MessageAlreadyPinnedError") {
    super(message);
  }
}

export class MessageNotPinnedError extends Error implements ReducerError {
  errorCode = "MessageNotPinnedError" as ErrorCode;
  constructor(message = "MessageNotPinnedError") {
    super(message);
  }
}

export const errors = {
  EditMessage: { MessageNotFoundError },
  DeleteMessage: { MessageNotFoundError },
  PinMessage: { MessageNotFoundError, MessageAlreadyPinnedError },
  UnpinMessage: { MessageNotPinnedError },
  AddReaction: { MessageNotFoundError },
  RemoveReaction: { MessageNotFoundError },
};
