import { generateMock } from "document-model";
import { describe, expect, it } from "vitest";
import {
  reducer,
  utils,
  isChannelDocument,
  addParticipant,
  removeParticipant,
  updateParticipantRole,
  AddParticipantInputSchema,
  RemoveParticipantInputSchema,
  UpdateParticipantRoleInputSchema,
} from "document-models/channel/v1";

describe("ParticipantsOperations", () => {
  it("should handle addParticipant operation", () => {
    const document = utils.createDocument();
    const input = generateMock(AddParticipantInputSchema());

    const updatedDocument = reducer(document, addParticipant(input));

    expect(isChannelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "ADD_PARTICIPANT",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle removeParticipant operation", () => {
    const document = utils.createDocument();
    const input = generateMock(RemoveParticipantInputSchema());

    const updatedDocument = reducer(document, removeParticipant(input));

    expect(isChannelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "REMOVE_PARTICIPANT",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle updateParticipantRole operation", () => {
    const document = utils.createDocument();
    const input = generateMock(UpdateParticipantRoleInputSchema());

    const updatedDocument = reducer(document, updateParticipantRole(input));

    expect(isChannelDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "UPDATE_PARTICIPANT_ROLE",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
