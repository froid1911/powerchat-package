import type { DocumentDispatch } from "@powerhousedao/reactor-browser";
import {
  useDocumentById,
  useDocumentsInSelectedDrive,
  useDocumentsInSelectedFolder,
  useSelectedDocument,
} from "@powerhousedao/reactor-browser";
import type { VoiceAction, VoiceDocument } from "document-models/voice/v1";
import {
  assertIsVoiceDocument,
  isVoiceDocument,
} from "./gen/document-schema.js";

/** Hook to get a Voice document by its id */
export function useVoiceDocumentById(
  documentId: string | null | undefined,
): [VoiceDocument, DocumentDispatch<VoiceAction>] | [undefined, undefined] {
  const [document, dispatch] = useDocumentById(documentId);
  if (!isVoiceDocument(document)) return [undefined, undefined];
  return [document, dispatch];
}

/** Hook to get the selected Voice document */
export function useSelectedVoiceDocument(): [
  VoiceDocument,
  DocumentDispatch<VoiceAction>,
] {
  const [document, dispatch] = useSelectedDocument();

  assertIsVoiceDocument(document);
  return [document, dispatch] as const;
}

/** Hook to get all Voice documents in the selected drive */
export function useVoiceDocumentsInSelectedDrive() {
  const documentsInSelectedDrive = useDocumentsInSelectedDrive();
  return documentsInSelectedDrive?.filter(isVoiceDocument);
}

/** Hook to get all Voice documents in the selected folder */
export function useVoiceDocumentsInSelectedFolder() {
  const documentsInSelectedFolder = useDocumentsInSelectedFolder();
  return documentsInSelectedFolder?.filter(isVoiceDocument);
}
