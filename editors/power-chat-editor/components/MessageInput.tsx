import React, { useState, useRef } from "react";
import type { Message } from "document-models/chat/v1";
import type { Participant } from "document-models/channel/v1";
import { EmojiPicker } from "./EmojiPicker.js";

interface MessageInputProps {
  channelName: string;
  replyTo: { message: Message; author: Participant | undefined } | null;
  onSendMessage: (content: string) => void;
  onCancelReply: () => void;
  disabled?: boolean;
}

export function MessageInput({
  channelName,
  replyTo,
  onSendMessage,
  onCancelReply,
  disabled,
}: MessageInputProps) {
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setText("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    if (e.key === "Escape" && replyTo) {
      onCancelReply();
    }
  };

  const insertEmoji = (emoji: string) => {
    setText((prev) => prev + emoji);
    inputRef.current?.focus();
  };

  return (
    <div className="powerchat-input-area">
      {replyTo && (
        <div className="powerchat-reply-bar">
          <span>
            Replying to <strong>{replyTo.author?.name || "Unknown"}</strong>
          </span>
          <button className="powerchat-reply-cancel" onClick={onCancelReply}>
            {"\u2715"}
          </button>
        </div>
      )}
      <div className="powerchat-input-row">
        <div className="powerchat-input-wrapper">
          <button
            className="powerchat-input-btn"
            onClick={() => setShowEmoji(!showEmoji)}
            title="Emoji"
          >
            {"\u{1F600}"}
          </button>
          <textarea
            ref={inputRef}
            className="powerchat-textarea"
            placeholder={
              disabled
                ? "Log in to send messages"
                : `Message #${channelName || "channel"}`
            }
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            disabled={disabled}
          />
          <button
            className="powerchat-send-btn"
            onClick={handleSend}
            disabled={disabled || !text.trim()}
            title="Send"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 10L17 3L10 17L9 11L3 10Z" fill="currentColor" />
            </svg>
          </button>
        </div>
        {showEmoji && (
          <div className="powerchat-input-emoji-popup">
            <EmojiPicker
              onSelect={insertEmoji}
              onClose={() => setShowEmoji(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
