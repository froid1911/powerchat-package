import type { DocumentDispatch } from "@powerhousedao/reactor-browser";
import {
  useDocumentById,
  useDocumentsInSelectedDrive,
  useDocumentsInSelectedFolder,
  useSelectedDocument,
} from "@powerhousedao/reactor-browser";
import type {
  ChannelAction,
  ChannelDocument,
} from "document-models/channel/v1";
import {
  assertIsChannelDocument,
  isChannelDocument,
} from "./gen/document-schema.js";

/** Hook to get a Channel document by its id */
export function useChannelDocumentById(
  documentId: string | null | undefined,
): [ChannelDocument, DocumentDispatch<ChannelAction>] | [undefined, undefined] {
  const [document, dispatch] = useDocumentById(documentId);
  if (!isChannelDocument(document)) return [undefined, undefined];
  return [document, dispatch];
}

/** Hook to get the selected Channel document */
export function useSelectedChannelDocument(): [
  ChannelDocument,
  DocumentDispatch<ChannelAction>,
] {
  const [document, dispatch] = useSelectedDocument();

  assertIsChannelDocument(document);
  return [document, dispatch] as const;
}

/** Hook to get all Channel documents in the selected drive */
export function useChannelDocumentsInSelectedDrive() {
  const documentsInSelectedDrive = useDocumentsInSelectedDrive();
  return documentsInSelectedDrive?.filter(isChannelDocument);
}

/** Hook to get all Channel documents in the selected folder */
export function useChannelDocumentsInSelectedFolder() {
  const documentsInSelectedFolder = useDocumentsInSelectedFolder();
  return documentsInSelectedFolder?.filter(isChannelDocument);
}
