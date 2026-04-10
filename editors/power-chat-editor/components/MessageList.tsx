import React, { useEffect, useRef } from "react";
import type { Message } from "document-models/chat/v1";
import type { Participant } from "document-models/channel/v1";
import { MessageItem, DateSeparator } from "./MessageItem.js";

interface MessageListProps {
  messages: Message[];
  participants: Participant[];
  currentUserId: string;
  pinnedMessageIds: string[];
  onReply: (messageId: string) => void;
  onAddReaction: (messageId: string, emoji: string) => void;
  onRemoveReaction: (messageId: string, emoji: string) => void;
  onPin: (messageId: string) => void;
  onDelete: (messageId: string) => void;
}

function getParticipant(
  participants: Participant[],
  id: string,
): Participant | undefined {
  return participants.find((p) => p.id === id);
}

function isSameDay(a: string, b: string): boolean {
  try {
    const da = new Date(a);
    const db = new Date(b);
    return (
      da.getFullYear() === db.getFullYear() &&
      da.getMonth() === db.getMonth() &&
      da.getDate() === db.getDate()
    );
  } catch {
    return false;
  }
}

function formatDateHeader(timestamp: string): string {
  try {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (isSameDay(timestamp, today.toISOString())) return "Today";
    if (isSameDay(timestamp, yesterday.toISOString())) return "Yesterday";

    return date.toLocaleDateString([], {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

const MESSAGE_GROUP_THRESHOLD_MS = 5 * 60 * 1000;

function isFirstInGroup(messages: Message[], index: number): boolean {
  if (index === 0) return true;
  const prev = messages[index - 1];
  const curr = messages[index];
  if (prev.authorId !== curr.authorId) return true;
  try {
    const diff =
      new Date(curr.timestamp).getTime() - new Date(prev.timestamp).getTime();
    return diff > MESSAGE_GROUP_THRESHOLD_MS;
  } catch {
    return true;
  }
}

export function MessageList({
  messages,
  participants,
  currentUserId,
  pinnedMessageIds,
  onReply,
  onAddReaction,
  onRemoveReaction,
  onPin,
  onDelete,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  if (messages.length === 0) {
    return (
      <div className="powerchat-message-list" ref={containerRef}>
        <div className="powerchat-welcome">
          <div className="powerchat-welcome-icon">#</div>
          <h3>Welcome to the channel!</h3>
          <p>This is the start of the conversation.</p>
        </div>
      </div>
    );
  }

  const messageMap = new Map(messages.map((m) => [m.id, m]));

  return (
    <div className="powerchat-message-list" ref={containerRef}>
      {messages.map((msg, i) => {
        const showDateSep =
          i === 0 || !isSameDay(messages[i - 1].timestamp, msg.timestamp);
        const replyTo = msg.replyToId
          ? messageMap.get(msg.replyToId)
          : undefined;

        return (
          <React.Fragment key={msg.id}>
            {showDateSep && (
              <DateSeparator date={formatDateHeader(msg.timestamp)} />
            )}
            <MessageItem
              message={msg}
              author={getParticipant(participants, msg.authorId)}
              currentUserId={currentUserId}
              isFirstInGroup={isFirstInGroup(messages, i)}
              replyToMessage={replyTo}
              replyToAuthor={
                replyTo
                  ? getParticipant(participants, replyTo.authorId)
                  : undefined
              }
              onReply={onReply}
              onAddReaction={onAddReaction}
              onRemoveReaction={onRemoveReaction}
              onPin={onPin}
              onDelete={onDelete}
              isPinned={pinnedMessageIds.includes(msg.id)}
            />
          </React.Fragment>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
