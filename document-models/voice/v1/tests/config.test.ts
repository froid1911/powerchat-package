import { generateMock } from "document-model";
import { describe, expect, it } from "vitest";
import {
  reducer,
  utils,
  isVoiceDocument,
  setChannelId,
  setMaxParticipants,
  SetChannelIdInputSchema,
  SetMaxParticipantsInputSchema,
} from "document-models/voice/v1";

describe("ConfigOperations", () => {
  it("should handle setChannelId operation", () => {
    const document = utils.createDocument();
    const input = generateMock(SetChannelIdInputSchema());

    const updatedDocument = reducer(document, setChannelId(input));

    expect(isVoiceDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "SET_CHANNEL_ID",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle setMaxParticipants operation", () => {
    const document = utils.createDocument();
    const input = generateMock(SetMaxParticipantsInputSchema());

    const updatedDocument = reducer(document, setMaxParticipants(input));

    expect(isVoiceDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "SET_MAX_PARTICIPANTS",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
