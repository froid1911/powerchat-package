/**
 * This is a scaffold file meant for customization:
 * - change it by adding new tests or modifying the existing ones
 */
/**
 * This is a scaffold file meant for customization:
 * - change it by adding new tests or modifying the existing ones
 */

import { describe, it, expect } from "vitest";
import {
  utils,
  initialGlobalState,
  initialLocalState,
  groupDocumentType,
  isGroupDocument,
  assertIsGroupDocument,
  isGroupState,
  assertIsGroupState,
} from "document-models/group/v1";
import { ZodError } from "zod";

describe("Group Document Model", () => {
  it("should create a new Group document", () => {
    const document = utils.createDocument();

    expect(document).toBeDefined();
    expect(document.header.documentType).toBe(groupDocumentType);
  });

  it("should create a new Group document with a valid initial state", () => {
    const document = utils.createDocument();
    expect(document.state.global).toStrictEqual(initialGlobalState);
    expect(document.state.local).toStrictEqual(initialLocalState);
    expect(isGroupDocument(document)).toBe(true);
    expect(isGroupState(document.state)).toBe(true);
  });
  it("should reject a document that is not a Group document", () => {
    const wrongDocumentType = utils.createDocument();
    wrongDocumentType.header.documentType = "the-wrong-thing-1234";
    try {
      expect(assertIsGroupDocument(wrongDocumentType)).toThrow();
      expect(isGroupDocument(wrongDocumentType)).toBe(false);
    } catch (error) {
      expect(error).toBeInstanceOf(ZodError);
    }
  });
  const wrongState = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  wrongState.state.global = {
    ...{ notWhat: "you want" },
  };
  try {
    expect(isGroupState(wrongState.state)).toBe(false);
    expect(assertIsGroupState(wrongState.state)).toThrow();
    expect(isGroupDocument(wrongState)).toBe(false);
    expect(assertIsGroupDocument(wrongState)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const wrongInitialState = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  wrongInitialState.initialState.global = {
    ...{ notWhat: "you want" },
  };
  try {
    expect(isGroupState(wrongInitialState.state)).toBe(false);
    expect(assertIsGroupState(wrongInitialState.state)).toThrow();
    expect(isGroupDocument(wrongInitialState)).toBe(false);
    expect(assertIsGroupDocument(wrongInitialState)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingIdInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingIdInHeader.header.id;
  try {
    expect(isGroupDocument(missingIdInHeader)).toBe(false);
    expect(assertIsGroupDocument(missingIdInHeader)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingNameInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingNameInHeader.header.name;
  try {
    expect(isGroupDocument(missingNameInHeader)).toBe(false);
    expect(assertIsGroupDocument(missingNameInHeader)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingCreatedAtUtcIsoInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingCreatedAtUtcIsoInHeader.header.createdAtUtcIso;
  try {
    expect(isGroupDocument(missingCreatedAtUtcIsoInHeader)).toBe(false);
    expect(assertIsGroupDocument(missingCreatedAtUtcIsoInHeader)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingLastModifiedAtUtcIsoInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingLastModifiedAtUtcIsoInHeader.header.lastModifiedAtUtcIso;
  try {
    expect(isGroupDocument(missingLastModifiedAtUtcIsoInHeader)).toBe(false);
    expect(
      assertIsGroupDocument(missingLastModifiedAtUtcIsoInHeader),
    ).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }
});
