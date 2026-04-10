import { generateMock } from "document-model";
import { describe, expect, it } from "vitest";
import {
  reducer,
  utils,
  isVoiceDocument,
  sendSignal,
  clearSignals,
  SendSignalInputSchema,
  ClearSignalsInputSchema,
} from "document-models/voice/v1";

describe("SignalingOperations", () => {
  it("should handle sendSignal operation", () => {
    const document = utils.createDocument();
    const input = generateMock(SendSignalInputSchema());

    const updatedDocument = reducer(document, sendSignal(input));

    expect(isVoiceDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "SEND_SIGNAL",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle clearSignals operation", () => {
    const document = utils.createDocument();
    const input = generateMock(ClearSignalsInputSchema());

    const updatedDocument = reducer(document, clearSignals(input));

    expect(isVoiceDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "CLEAR_SIGNALS",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
