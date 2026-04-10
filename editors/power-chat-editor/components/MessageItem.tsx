import React, { useState } from "react";
import type { Message } from "document-models/chat/v1";
import type { Participant } from "document-models/channel/v1";
import { Avatar } from "./Avatar.js";
import { ReactionBadge } from "./ReactionBadge.js";
import {
  LinkPreview,
  extractUrls,
  renderMessageContent,
} from "./LinkPreview.js";
import { EmojiPicker } from "./EmojiPicker.js";

interface MessageItemProps {
  message: Message;
  author: Participant | undefined;
  currentUserId: string;
  isFirstInGroup: boolean;
  replyToMessage: Message | undefined;
  replyToAuthor: Participant | undefined;
  onReply: (messageId: string) => void;
  onAddReaction: (messageId: string, emoji: string) => void;
  onRemoveReaction: (messageId: string, emoji: string) => void;
  onPin: (messageId: string) => void;
  onDelete: (messageId: string) => void;
  isPinned: boolean;
}

function formatTime(timestamp: string): string {
  try {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

function formatFullDate(timestamp: string): string {
  try {
    return new Date(timestamp).toLocaleDateString([], {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export function MessageItem({
  message,
  author,
  currentUserId,
  isFirstInGroup,
  replyToMessage,
  replyToAuthor,
  onReply,
  onAddReaction,
  onRemoveReaction,
  onPin,
  onDelete,
  isPinned,
}: MessageItemProps) {
  const [showActions, setShowActions] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const authorName = author?.name || "Unknown";
  const urls = extractUrls(message.content);

  return (
    <div
      className={`powerchat-message ${isFirstInGroup ? "first-in-group" : ""}`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => {
        setShowActions(false);
        setShowEmojiPicker(false);
      }}
    >
      {message.replyToId && replyToMessage && (
        <div className="powerchat-reply-context">
          <div className="powerchat-reply-line" />
          <Avatar name={replyToAuthor?.name || "Unknown"} size={16} />
          <span className="powerchat-reply-author">
            {replyToAuthor?.name || "Unknown"}
          </span>
          <span className="powerchat-reply-text">
            {replyToMessage.content.slice(0, 100)}
            {replyToMessage.content.length > 100 ? "..." : ""}
          </span>
        </div>
      )}

      <div className="powerchat-message-row">
        {isFirstInGroup ? (
          <Avatar name={authorName} size={40} />
        ) : (
          <span
            className="powerchat-message-time-gutter"
            title={formatFullDate(message.timestamp)}
          >
            {formatTime(message.timestamp)}
          </span>
        )}

        <div className="powerchat-message-content">
          {isFirstInGroup && (
            <div className="powerchat-message-header">
              <span className="powerchat-author-name">{authorName}</span>
              <span
                className="powerchat-timestamp"
                title={formatFullDate(message.timestamp)}
              >
                {formatTime(message.timestamp)}
              </span>
              {isPinned && (
                <span className="powerchat-pin-badge" title="Pinned message">
                  {"\u{1F4CC}"}
                </span>
              )}
            </div>
          )}

          <div className="powerchat-message-text">
            {renderMessageContent(message.content)}
            {message.edited && (
              <span className="powerchat-edited">(edited)</span>
            )}
          </div>

          {urls.map((url, i) => (
            <LinkPreview key={i} url={url} />
          ))}

          {message.reactions.length > 0 && (
            <div className="powerchat-reactions">
              {message.reactions.map((reaction) => (
                <ReactionBadge
                  key={reaction.id}
                  emoji={reaction.emoji}
                  count={reaction.participantIds.length}
                  isActive={reaction.participantIds.includes(currentUserId)}
                  onClick={() => {
                    if (reaction.participantIds.includes(currentUserId)) {
                      onRemoveReaction(message.id, reaction.emoji);
                    } else {
                      onAddReaction(message.id, reaction.emoji);
                    }
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {showActions && (
          <div className="powerchat-message-actions">
            <button
              title="Add Reaction"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            >
              {"\u{1F600}"}
            </button>
            <button title="Reply" onClick={() => onReply(message.id)}>
              {"\u21A9"}
            </button>
            <button
              title={isPinned ? "Unpin" : "Pin"}
              onClick={() => onPin(message.id)}
            >
              {"\u{1F4CC}"}
            </button>
            <button title="Delete" onClick={() => onDelete(message.id)}>
              {"\u{1F5D1}"}
            </button>
            {showEmojiPicker && (
              <div className="powerchat-emoji-picker-popup">
                <EmojiPicker
                  onSelect={(emoji) => onAddReaction(message.id, emoji)}
                  onClose={() => setShowEmojiPicker(false)}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function DateSeparator({ date }: { date: string }) {
  return (
    <div className="powerchat-date-separator">
      <div className="powerchat-date-line" />
      <span className="powerchat-date-text">{date}</span>
      <div className="powerchat-date-line" />
    </div>
  );
}
