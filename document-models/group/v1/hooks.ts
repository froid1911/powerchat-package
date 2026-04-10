import type { DocumentDispatch } from "@powerhousedao/reactor-browser";
import {
  useDocumentById,
  useDocumentsInSelectedDrive,
  useDocumentsInSelectedFolder,
  useSelectedDocument,
} from "@powerhousedao/reactor-browser";
import type { GroupAction, GroupDocument } from "document-models/group/v1";
import {
  assertIsGroupDocument,
  isGroupDocument,
} from "./gen/document-schema.js";

/** Hook to get a Group document by its id */
export function useGroupDocumentById(
  documentId: string | null | undefined,
): [GroupDocument, DocumentDispatch<GroupAction>] | [undefined, undefined] {
  const [document, dispatch] = useDocumentById(documentId);
  if (!isGroupDocument(document)) return [undefined, undefined];
  return [document, dispatch];
}

/** Hook to get the selected Group document */
export function useSelectedGroupDocument(): [
  GroupDocument,
  DocumentDispatch<GroupAction>,
] {
  const [document, dispatch] = useSelectedDocument();

  assertIsGroupDocument(document);
  return [document, dispatch] as const;
}

/** Hook to get all Group documents in the selected drive */
export function useGroupDocumentsInSelectedDrive() {
  const documentsInSelectedDrive = useDocumentsInSelectedDrive();
  return documentsInSelectedDrive?.filter(isGroupDocument);
}

/** Hook to get all Group documents in the selected folder */
export function useGroupDocumentsInSelectedFolder() {
  const documentsInSelectedFolder = useDocumentsInSelectedFolder();
  return documentsInSelectedFolder?.filter(isGroupDocument);
}
