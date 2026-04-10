export type ErrorCode =
  | "DuplicateParticipantError"
  | "ParticipantNotFoundError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class DuplicateParticipantError extends Error implements ReducerError {
  errorCode = "DuplicateParticipantError" as ErrorCode;
  constructor(message = "DuplicateParticipantError") {
    super(message);
  }
}

export class ParticipantNotFoundError extends Error implements ReducerError {
  errorCode = "ParticipantNotFoundError" as ErrorCode;
  constructor(message = "ParticipantNotFoundError") {
    super(message);
  }
}

export const errors = {
  AddParticipant: { DuplicateParticipantError },
  RemoveParticipant: { ParticipantNotFoundError },
  UpdateParticipantRole: { ParticipantNotFoundError },
};
