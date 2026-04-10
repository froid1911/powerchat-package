import type { DocumentDispatch } from "@powerhousedao/reactor-browser";
import {
  useDocumentById,
  useDocumentsInSelectedDrive,
  useDocumentsInSelectedFolder,
  useSelectedDocument,
} from "@powerhousedao/reactor-browser";
import type { ChatAction, ChatDocument } from "document-models/chat/v1";
import { assertIsChatDocument, isChatDocument } from "./gen/document-schema.js";

/** Hook to get a Chat document by its id */
export function useChatDocumentById(
  documentId: string | null | undefined,
): [ChatDocument, DocumentDispatch<ChatAction>] | [undefined, undefined] {
  const [document, dispatch] = useDocumentById(documentId);
  if (!isChatDocument(document)) return [undefined, undefined];
  return [document, dispatch];
}

/** Hook to get the selected Chat document */
export function useSelectedChatDocument(): [
  ChatDocument,
  DocumentDispatch<ChatAction>,
] {
  const [document, dispatch] = useSelectedDocument();

  assertIsChatDocument(document);
  return [document, dispatch] as const;
}

/** Hook to get all Chat documents in the selected drive */
export function useChatDocumentsInSelectedDrive() {
  const documentsInSelectedDrive = useDocumentsInSelectedDrive();
  return documentsInSelectedDrive?.filter(isChatDocument);
}

/** Hook to get all Chat documents in the selected folder */
export function useChatDocumentsInSelectedFolder() {
  const documentsInSelectedFolder = useDocumentsInSelectedFolder();
  return documentsInSelectedFolder?.filter(isChatDocument);
}
