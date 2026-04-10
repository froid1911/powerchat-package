import { useRenownAuth } from "@powerhousedao/reactor-browser";
import { generateId } from "document-model";
import React, { useState, useCallback, useMemo } from "react";
import { useSelectedChatDocument } from "document-models/chat";
import {
  useChannelDocumentById,
  useChannelDocumentsInSelectedDrive,
} from "document-models/channel";
import {
  sendMessage,
  deleteMessage,
  pinMessage,
  unpinMessage,
  addReaction,
  removeReaction,
} from "../../document-models/chat/v1/gen/messages/creators.js";
import {
  addParticipant,
  removeParticipant,
  updateParticipantRole,
} from "../../document-models/channel/v1/gen/participants/creators.js";
import { setChannelVisibility } from "../../document-models/channel/v1/gen/channel/creators.js";
import type {
  ParticipantRole,
  ChannelVisibility,
} from "document-models/channel/v1";
import { ChannelHeader } from "./components/ChannelHeader.js";
import { MessageList } from "./components/MessageList.js";
import { MessageInput } from "./components/MessageInput.js";
import { MemberList } from "./components/MemberList.js";
import { ChannelSettings } from "./components/ChannelSettings.js";
import { PowerChatStyles } from "./components/PowerChatStyles.js";

function useCurrentUser() {
  const auth = useRenownAuth();
  const did = auth.user?.did;
  const displayName =
    auth.displayName ||
    auth.user?.profile?.username ||
    auth.ensName ||
    auth.displayAddress ||
    "Anonymous";
  const avatarUrl = auth.avatarUrl || auth.user?.profile?.userImage || null;

  return {
    id: did || "anonymous",
    name: displayName,
    avatarUrl,
    isLoggedIn: auth.status === "authorized" && !!did,
  };
}

export default function Editor() {
  const [chatDoc, chatDispatch] = useSelectedChatDocument();
  const currentUser = useCurrentUser();

  // Load linked channel document for permissions/participants
  const channelId = chatDoc.state.global.channelId;
  const [channelDoc, channelDispatch] = useChannelDocumentById(channelId);

  // Collect all known users across all channels in the drive for autocomplete
  const allChannels = useChannelDocumentsInSelectedDrive();
  const knownUsers = useMemo(() => {
    const userMap = new Map<
      string,
      { id: string; name: string; avatar: string | null | undefined }
    >();
    for (const ch of allChannels || []) {
      for (const p of ch.state.global.participants) {
        if (!userMap.has(p.id)) {
          userMap.set(p.id, { id: p.id, name: p.name, avatar: p.avatar });
        }
      }
    }
    return Array.from(userMap.values());
  }, [allChannels]);

  const [showMembers, setShowMembers] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [replyToId, setReplyToId] = useState<string | null>(null);

  const chatState = chatDoc.state.global;
  const channelState = channelDoc?.state.global;
  const channelName =
    channelState?.name ||
    channelDoc?.header.name ||
    chatDoc.header.name ||
    "unnamed";
  const participants = channelState?.participants || [];
  const visibility = channelState?.visibility || "PUBLIC";

  const replyToMessage = replyToId
    ? chatState.messages.find((m) => m.id === replyToId)
    : undefined;
  const replyToAuthor = replyToMessage
    ? participants.find((p) => p.id === replyToMessage.authorId)
    : undefined;

  const ensureParticipant = useCallback(() => {
    if (!currentUser.isLoggedIn || !channelDispatch) return;
    const exists = participants.some((p) => p.id === currentUser.id);
    if (!exists) {
      channelDispatch(
        addParticipant({
          id: currentUser.id,
          name: currentUser.name,
          avatar: currentUser.avatarUrl,
          role: "MEMBER",
          joinedAt: new Date().toISOString(),
        }),
      );
    }
  }, [channelDispatch, participants, currentUser]);

  const handleSendMessage = useCallback(
    (content: string) => {
      if (!currentUser.isLoggedIn) return;
      ensureParticipant();
      chatDispatch(
        sendMessage(
          {
            id: generateId(),
            authorId: currentUser.id,
            content,
            timestamp: new Date().toISOString(),
            replyToId: replyToId || undefined,
          },
          [],
        ),
      );
      setReplyToId(null);
    },
    [chatDispatch, replyToId, currentUser, ensureParticipant],
  );

  const handleAddReaction = useCallback(
    (messageId: string, emoji: string) => {
      if (!currentUser.isLoggedIn) return;
      ensureParticipant();
      chatDispatch(
        addReaction({
          id: generateId(),
          messageId,
          emoji,
          participantId: currentUser.id,
        }),
      );
    },
    [chatDispatch, currentUser, ensureParticipant],
  );

  const handleRemoveReaction = useCallback(
    (messageId: string, emoji: string) => {
      if (!currentUser.isLoggedIn) return;
      chatDispatch(
        removeReaction({
          messageId,
          emoji,
          participantId: currentUser.id,
        }),
      );
    },
    [chatDispatch, currentUser],
  );

  const handlePin = useCallback(
    (messageId: string) => {
      if (chatState.pinnedMessageIds.includes(messageId)) {
        chatDispatch(unpinMessage({ messageId }));
      } else {
        chatDispatch(pinMessage({ messageId }));
      }
    },
    [chatDispatch, chatState.pinnedMessageIds],
  );

  const handleDelete = useCallback(
    (messageId: string) => {
      chatDispatch(deleteMessage({ messageId }));
    },
    [chatDispatch],
  );

  const handleChangeVisibility = useCallback(
    (vis: ChannelVisibility) => {
      channelDispatch?.(setChannelVisibility({ visibility: vis }));
    },
    [channelDispatch],
  );

  const handleChangeRole = useCallback(
    (participantId: string, role: ParticipantRole) => {
      channelDispatch?.(updateParticipantRole({ participantId, role }));
    },
    [channelDispatch],
  );

  const handleRemoveParticipant = useCallback(
    (participantId: string) => {
      channelDispatch?.(removeParticipant({ participantId }));
    },
    [channelDispatch],
  );

  const handleAddMember = useCallback(
    (
      user: { id: string; name: string; avatar: string | null | undefined },
      role: ParticipantRole,
    ) => {
      channelDispatch?.(
        addParticipant({
          id: user.id,
          name: user.name,
          avatar: user.avatar || null,
          role,
          joinedAt: new Date().toISOString(),
        }),
      );
    },
    [channelDispatch],
  );

  return (
    <div className="powerchat-channel-editor">
      <PowerChatStyles />
      <ChannelHeader
        name={channelName}
        topic={channelState?.topic}
        visibility={visibility}
        participantCount={participants.length}
        showMembers={showMembers}
        onToggleMembers={() => setShowMembers(!showMembers)}
        onOpenSettings={() => setShowSettings(true)}
      />
      <div className="powerchat-content">
        <div className="powerchat-chat-area">
          <MessageList
            messages={chatState.messages}
            participants={participants}
            currentUserId={currentUser.id}
            pinnedMessageIds={chatState.pinnedMessageIds}
            onReply={setReplyToId}
            onAddReaction={handleAddReaction}
            onRemoveReaction={handleRemoveReaction}
            onPin={handlePin}
            onDelete={handleDelete}
          />
          <MessageInput
            channelName={channelName}
            replyTo={
              replyToMessage
                ? { message: replyToMessage, author: replyToAuthor }
                : null
            }
            onSendMessage={handleSendMessage}
            onCancelReply={() => setReplyToId(null)}
            disabled={!currentUser.isLoggedIn}
          />
        </div>
        {showMembers && <MemberList participants={participants} />}
      </div>
      {showSettings && channelDoc && (
        <ChannelSettings
          visibility={visibility}
          participants={participants}
          knownUsers={knownUsers}
          onChangeVisibility={handleChangeVisibility}
          onChangeRole={handleChangeRole}
          onRemoveParticipant={handleRemoveParticipant}
          onAddMember={handleAddMember}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
