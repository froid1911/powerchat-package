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
  channelDocumentType,
  isChannelDocument,
  assertIsChannelDocument,
  isChannelState,
  assertIsChannelState,
} from "document-models/channel/v1";
import { ZodError } from "zod";

describe("Channel Document Model", () => {
  it("should create a new Channel document", () => {
    const document = utils.createDocument();

    expect(document).toBeDefined();
    expect(document.header.documentType).toBe(channelDocumentType);
  });

  it("should create a new Channel document with a valid initial state", () => {
    const document = utils.createDocument();
    expect(document.state.global).toStrictEqual(initialGlobalState);
    expect(document.state.local).toStrictEqual(initialLocalState);
    expect(isChannelDocument(document)).toBe(true);
    expect(isChannelState(document.state)).toBe(true);
  });
  it("should reject a document that is not a Channel document", () => {
    const wrongDocumentType = utils.createDocument();
    wrongDocumentType.header.documentType = "the-wrong-thing-1234";
    try {
      expect(assertIsChannelDocument(wrongDocumentType)).toThrow();
      expect(isChannelDocument(wrongDocumentType)).toBe(false);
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
    expect(isChannelState(wrongState.state)).toBe(false);
    expect(assertIsChannelState(wrongState.state)).toThrow();
    expect(isChannelDocument(wrongState)).toBe(false);
    expect(assertIsChannelDocument(wrongState)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const wrongInitialState = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  wrongInitialState.initialState.global = {
    ...{ notWhat: "you want" },
  };
  try {
    expect(isChannelState(wrongInitialState.state)).toBe(false);
    expect(assertIsChannelState(wrongInitialState.state)).toThrow();
    expect(isChannelDocument(wrongInitialState)).toBe(false);
    expect(assertIsChannelDocument(wrongInitialState)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingIdInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingIdInHeader.header.id;
  try {
    expect(isChannelDocument(missingIdInHeader)).toBe(false);
    expect(assertIsChannelDocument(missingIdInHeader)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingNameInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingNameInHeader.header.name;
  try {
    expect(isChannelDocument(missingNameInHeader)).toBe(false);
    expect(assertIsChannelDocument(missingNameInHeader)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingCreatedAtUtcIsoInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingCreatedAtUtcIsoInHeader.header.createdAtUtcIso;
  try {
    expect(isChannelDocument(missingCreatedAtUtcIsoInHeader)).toBe(false);
    expect(assertIsChannelDocument(missingCreatedAtUtcIsoInHeader)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingLastModifiedAtUtcIsoInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingLastModifiedAtUtcIsoInHeader.header.lastModifiedAtUtcIso;
  try {
    expect(isChannelDocument(missingLastModifiedAtUtcIsoInHeader)).toBe(false);
    expect(
      assertIsChannelDocument(missingLastModifiedAtUtcIsoInHeader),
    ).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }
});
