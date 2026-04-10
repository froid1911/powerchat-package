import { generateMock } from "document-model";
import { describe, expect, it } from "vitest";
import {
  reducer,
  utils,
  isChannelDocument,
  setChannelName,
  setChannelDescription,
  setChannelVisibility,
  setChannelTopic,
  SetChannelNameInputSchema,
  SetChannelDescriptionInputSchema,
  SetChannelVisibilityInputSchema,
  SetChannelTopicInputSchema,
  setChannelType,
  SetChannelTypeInputSchema,
} from "document-models/channel/v1";

describe("ChannelOperations", () => {
  it("should handle setChannelName operation", () => {
    const document = utils.createDocument();
    const input = generateMock(SetChannelNameInputSchema());

    const updatedDocument = reducer(document, setChannelName(input));

    expect(isChannelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "SET_CHANNEL_NAME",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle setChannelDescription operation", () => {
    const document = utils.createDocument();
    const input = generateMock(SetChannelDescriptionInputSchema());

    const updatedDocument = reducer(document, setChannelDescription(input));

    expect(isChannelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "SET_CHANNEL_DESCRIPTION",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle setChannelVisibility operation", () => {
    const document = utils.createDocument();
    const input = generateMock(SetChannelVisibilityInputSchema());

    const updatedDocument = reducer(document, setChannelVisibility(input));

    expect(isChannelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "SET_CHANNEL_VISIBILITY",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle setChannelTopic operation", () => {
    const document = utils.createDocument();
    const input = generateMock(SetChannelTopicInputSchema());

    const updatedDocument = reducer(document, setChannelTopic(input));

    expect(isChannelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "SET_CHANNEL_TOPIC",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle setChannelType operation", () => {
    const document = utils.createDocument();
    const input = generateMock(SetChannelTypeInputSchema());

    const updatedDocument = reducer(document, setChannelType(input));

    expect(isChannelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "SET_CHANNEL_TYPE",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
