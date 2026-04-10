import { generateMock } from "document-model";
import { describe, expect, it } from "vitest";
import {
  reducer,
  utils,
  isGroupDocument,
  setGroupName,
  addChannel,
  removeChannel,
  reorderChannels,
  SetGroupNameInputSchema,
  AddChannelInputSchema,
  RemoveChannelInputSchema,
  ReorderChannelsInputSchema,
} from "document-models/group/v1";

describe("GroupOperations", () => {
  it("should handle setGroupName operation", () => {
    const document = utils.createDocument();
    const input = generateMock(SetGroupNameInputSchema());

    const updatedDocument = reducer(document, setGroupName(input));

    expect(isGroupDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "SET_GROUP_NAME",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle addChannel operation", () => {
    const document = utils.createDocument();
    const input = generateMock(AddChannelInputSchema());

    const updatedDocument = reducer(document, addChannel(input));

    expect(isGroupDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "ADD_CHANNEL",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle removeChannel operation", () => {
    const document = utils.createDocument();
    const input = generateMock(RemoveChannelInputSchema());

    const updatedDocument = reducer(document, removeChannel(input));

    expect(isGroupDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "REMOVE_CHANNEL",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle reorderChannels operation", () => {
    const document = utils.createDocument();
    const input = generateMock(ReorderChannelsInputSchema());

    const updatedDocument = reducer(document, reorderChannels(input));

    expect(isGroupDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "REORDER_CHANNELS",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
