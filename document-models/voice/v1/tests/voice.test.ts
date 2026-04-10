import { generateMock } from "document-model";
import { describe, expect, it } from "vitest";
import {
  reducer,
  utils,
  isVoiceDocument,
  joinVoice,
  leaveVoice,
  mute,
  unmute,
  deafen,
  undeafen,
  JoinVoiceInputSchema,
  LeaveVoiceInputSchema,
  MuteInputSchema,
  UnmuteInputSchema,
  DeafenInputSchema,
  UndeafenInputSchema,
} from "document-models/voice/v1";

describe("VoiceOperations", () => {
  it("should handle joinVoice operation", () => {
    const document = utils.createDocument();
    const input = generateMock(JoinVoiceInputSchema());

    const updatedDocument = reducer(document, joinVoice(input));

    expect(isVoiceDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe("JOIN_VOICE");
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle leaveVoice operation", () => {
    const document = utils.createDocument();
    const input = generateMock(LeaveVoiceInputSchema());

    const updatedDocument = reducer(document, leaveVoice(input));

    expect(isVoiceDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "LEAVE_VOICE",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle mute operation", () => {
    const document = utils.createDocument();
    const input = generateMock(MuteInputSchema());

    const updatedDocument = reducer(document, mute(input));

    expect(isVoiceDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe("MUTE");
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle unmute operation", () => {
    const document = utils.createDocument();
    const input = generateMock(UnmuteInputSchema());

    const updatedDocument = reducer(document, unmute(input));

    expect(isVoiceDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe("UNMUTE");
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle deafen operation", () => {
    const document = utils.createDocument();
    const input = generateMock(DeafenInputSchema());

    const updatedDocument = reducer(document, deafen(input));

    expect(isVoiceDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe("DEAFEN");
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle undeafen operation", () => {
    const document = utils.createDocument();
    const input = generateMock(UndeafenInputSchema());

    const updatedDocument = reducer(document, undeafen(input));

    expect(isVoiceDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe("UNDEAFEN");
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
