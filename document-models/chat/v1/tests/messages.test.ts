import { generateMock } from "document-model";
import { describe, expect, it } from "vitest";
import {
  reducer,
  utils,
  isChatDocument,
  sendMessage,
  editMessage,
  deleteMessage,
  pinMessage,
  unpinMessage,
  addReaction,
  removeReaction,
  SendMessageInputSchema,
  EditMessageInputSchema,
  DeleteMessageInputSchema,
  PinMessageInputSchema,
  UnpinMessageInputSchema,
  AddReactionInputSchema,
  RemoveReactionInputSchema,
} from "document-models/chat/v1";

describe("MessagesOperations", () => {
  it("should handle sendMessage operation", () => {
    const document = utils.createDocument();
    const input = generateMock(SendMessageInputSchema());

    const updatedDocument = reducer(document, sendMessage(input, []));

    expect(isChatDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "SEND_MESSAGE",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle editMessage operation", () => {
    const document = utils.createDocument();
    const input = generateMock(EditMessageInputSchema());

    const updatedDocument = reducer(document, editMessage(input));

    expect(isChatDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "EDIT_MESSAGE",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle deleteMessage operation", () => {
    const document = utils.createDocument();
    const input = generateMock(DeleteMessageInputSchema());

    const updatedDocument = reducer(document, deleteMessage(input));

    expect(isChatDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "DELETE_MESSAGE",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle pinMessage operation", () => {
    const document = utils.createDocument();
    const input = generateMock(PinMessageInputSchema());

    const updatedDocument = reducer(document, pinMessage(input));

    expect(isChatDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "PIN_MESSAGE",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle unpinMessage operation", () => {
    const document = utils.createDocument();
    const input = generateMock(UnpinMessageInputSchema());

    const updatedDocument = reducer(document, unpinMessage(input));

    expect(isChatDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "UNPIN_MESSAGE",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle addReaction operation", () => {
    const document = utils.createDocument();
    const input = generateMock(AddReactionInputSchema());

    const updatedDocument = reducer(document, addReaction(input));

    expect(isChatDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "ADD_REACTION",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle removeReaction operation", () => {
    const document = utils.createDocument();
    const input = generateMock(RemoveReactionInputSchema());

    const updatedDocument = reducer(document, removeReaction(input));

    expect(isChatDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "REMOVE_REACTION",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
