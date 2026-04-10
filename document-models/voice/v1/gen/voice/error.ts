export type ErrorCode =
  | "VoiceChannelFullError"
  | "AlreadyInVoiceError"
  | "NotInVoiceError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class VoiceChannelFullError extends Error implements ReducerError {
  errorCode = "VoiceChannelFullError" as ErrorCode;
  constructor(message = "VoiceChannelFullError") {
    super(message);
  }
}

export class AlreadyInVoiceError extends Error implements ReducerError {
  errorCode = "AlreadyInVoiceError" as ErrorCode;
  constructor(message = "AlreadyInVoiceError") {
    super(message);
  }
}

export class NotInVoiceError extends Error implements ReducerError {
  errorCode = "NotInVoiceError" as ErrorCode;
  constructor(message = "NotInVoiceError") {
    super(message);
  }
}

export const errors = {
  JoinVoice: { VoiceChannelFullError, AlreadyInVoiceError },
  LeaveVoice: { NotInVoiceError },
  Mute: { NotInVoiceError },
  Unmute: { NotInVoiceError },
  Deafen: { NotInVoiceError },
  Undeafen: { NotInVoiceError },
};
