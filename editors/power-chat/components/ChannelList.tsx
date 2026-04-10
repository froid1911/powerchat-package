import { dispatchActions } from "@powerhousedao/reactor-browser";
import {
  addChannel,
  removeChannel,
  reorderChannels,
} from "../../../document-models/group/v1/gen/group/creators.js";
import type { ChannelDocument } from "document-models/channel/v1";
import type { VoiceParticipant } from "document-models/voice/v1";
import React, { useState, useCallback, useRef } from "react";
import { Avatar } from "../../power-chat-editor/components/Avatar.js";

interface DragState {
  channelId: string;
  sourceGroupId: string | null;
}

interface ChannelListProps {
  groupId: string | null;
  groupName: string;
  channels: ChannelDocument[];
  activeChannelId: string | null;
  isCollapsed: boolean;
  onToggle: () => void;
  onSelectChannel: (channelId: string) => void;
  voiceParticipants: Map<string, VoiceParticipant[]>;
  children?: React.ReactNode;
}

export function ChannelList({
  groupId,
  groupName,
  channels,
  activeChannelId,
  isCollapsed,
  onToggle,
  onSelectChannel,
  voiceParticipants,
  children,
}: ChannelListProps) {
  const [dropTarget, setDropTarget] = useState<number | null>(null);
  const dragRef = useRef<DragState | null>(null);

  const handleDragStart = useCallback(
    (e: React.DragEvent, channelId: string) => {
      dragRef.current = { channelId, sourceGroupId: groupId };
      e.dataTransfer.setData(
        "application/powerchat-channel",
        JSON.stringify({ channelId, sourceGroupId: groupId }),
      );
      e.dataTransfer.effectAllowed = "move";
    },
    [groupId],
  );

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    if (!e.dataTransfer.types.includes("application/powerchat-channel")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDropTarget(index);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDropTarget(null);
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent, targetIndex: number) => {
      e.preventDefault();
      setDropTarget(null);

      const data = e.dataTransfer.getData("application/powerchat-channel");
      if (!data) return;

      const { channelId, sourceGroupId } = JSON.parse(data) as DragState;

      if (sourceGroupId === groupId) {
        // Reorder within same group
        if (!groupId) return; // can't reorder ungrouped
        const currentIds = channels.map((ch) => ch.header.id);
        const fromIndex = currentIds.indexOf(channelId);
        if (fromIndex === -1) return;

        const newIds = [...currentIds];
        newIds.splice(fromIndex, 1);
        newIds.splice(
          targetIndex > fromIndex ? targetIndex - 1 : targetIndex,
          0,
          channelId,
        );

        await dispatchActions(reorderChannels({ channelIds: newIds }), groupId);
      } else {
        // Move between groups
        // Remove from source group
        if (sourceGroupId) {
          await dispatchActions(removeChannel({ channelId }), sourceGroupId);
        }
        // Add to target group
        if (groupId) {
          // Add then reorder to put at correct position
          await dispatchActions(addChannel({ channelId }), groupId);

          const newIds = channels.map((ch) => ch.header.id);
          newIds.splice(targetIndex, 0, channelId);
          await dispatchActions(
            reorderChannels({ channelIds: newIds }),
            groupId,
          );
        }
      }
    },
    [groupId, channels],
  );

  // Drop zone for dropping onto the group header (append to end)
  const handleGroupDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setDropTarget(null);

      const data = e.dataTransfer.getData("application/powerchat-channel");
      if (!data || !groupId) return;

      const { channelId, sourceGroupId } = JSON.parse(data) as DragState;
      if (sourceGroupId === groupId) return;

      if (sourceGroupId) {
        await dispatchActions(removeChannel({ channelId }), sourceGroupId);
      }
      await dispatchActions(addChannel({ channelId }), groupId);
    },
    [groupId],
  );

  const handleGroupDragOver = useCallback(
    (e: React.DragEvent) => {
      if (
        !e.dataTransfer.types.includes("application/powerchat-channel") ||
        !groupId
      )
        return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
    },
    [groupId],
  );

  return (
    <div className="powerchat-category">
      <button
        className="powerchat-category-header"
        onClick={onToggle}
        onDragOver={handleGroupDragOver}
        onDrop={handleGroupDrop}
      >
        <svg
          className={`powerchat-category-arrow ${isCollapsed ? "collapsed" : ""}`}
          width="12"
          height="12"
          viewBox="0 0 12 12"
        >
          <path fill="currentColor" d="M2 4l4 4 4-4" />
        </svg>
        <span>{groupName.toUpperCase()}</span>
      </button>
      {!isCollapsed && (
        <>
          {channels.map((ch, index) => {
            const isPrivate = ch.state.global.visibility === "PRIVATE";
            const isVoice = ch.state.global.channelType === "VOICE";
            const isSelected = activeChannelId === ch.header.id;
            const name = ch.state.global.name || ch.header.name || "unnamed";
            const voiceUsers = voiceParticipants.get(ch.header.id) || [];

            return (
              <React.Fragment key={ch.header.id}>
                {dropTarget === index && (
                  <div className="powerchat-drop-indicator" />
                )}
                <div>
                  <button
                    className={`powerchat-channel-item ${isSelected ? "active" : ""}`}
                    onClick={() => onSelectChannel(ch.header.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, ch.header.id)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDragLeave={handleDragLeave}
                  >
                    <span className="powerchat-channel-icon">
                      {isVoice ? (
                        <svg width="16" height="16" viewBox="0 0 16 16">
                          <path
                            fill="currentColor"
                            d="M11.536 14.01A8.47 8.47 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.48 7.48 0 0 1 13.026 8c0 2.071-.84 3.946-2.198 5.303l.708.707z"
                          />
                          <path
                            fill="currentColor"
                            d="M10.121 12.596A6.48 6.48 0 0 0 12.026 8a6.48 6.48 0 0 0-1.905-4.596l-.707.707A5.48 5.48 0 0 1 11.026 8a5.48 5.48 0 0 1-1.612 3.889l.707.707z"
                          />
                          <path
                            fill="currentColor"
                            d="M8.707 11.182A4.49 4.49 0 0 0 10.026 8a4.49 4.49 0 0 0-1.319-3.182l-.707.707A3.49 3.49 0 0 1 9.026 8a3.49 3.49 0 0 1-1.026 2.475l.707.707zM6.026 4v8l-3-3H1.026v-2h2l3-3z"
                          />
                        </svg>
                      ) : isPrivate ? (
                        <svg width="16" height="16" viewBox="0 0 16 16">
                          <path
                            fill="currentColor"
                            d="M13 6h-1V4.5C12 2.019 9.981 0 7.5 0S3 2.019 3 4.5V6H2a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1zM4.5 4.5C4.5 2.846 5.846 1.5 7.5 1.5S10.5 2.846 10.5 4.5V6h-6V4.5z"
                          />
                        </svg>
                      ) : (
                        <span className="powerchat-hash">#</span>
                      )}
                    </span>
                    <span className="powerchat-channel-name">{name}</span>
                  </button>
                  {isVoice && voiceUsers.length > 0 && (
                    <div className="powerchat-voice-users">
                      {voiceUsers.map((u) => (
                        <div key={u.id} className="powerchat-voice-user">
                          <Avatar name={u.name} size={20} />
                          <span className="powerchat-voice-user-name">
                            {u.name}
                          </span>
                          {u.isMuted && (
                            <span className="powerchat-voice-muted-icon">
                              <svg width="12" height="12" viewBox="0 0 16 16">
                                <path
                                  fill="#f23f43"
                                  d="M13 8c0-.6-.1-1.2-.3-1.7l-1.1 1.1c0 .2.1.4.1.6 0 2.2-1.8 4-4 4-.2 0-.4 0-.6-.1l-1.1 1.1c.5.2 1.1.3 1.7.3 3 0 5.3-2.3 5.3-5.3zM9 3.1V1c0-.6-.4-1-1-1S7 .4 7 1v5.2L9 3.1zM1.3 1.7L0 3l4.3 4.3C4.1 7.5 4 7.7 4 8c0 2.2 1.8 4 4 4 .3 0 .5-.1.7-.1L10.4 13.6c-.7.3-1.5.4-2.4.4-3 0-5.3-2.3-5.3-5.3H1.3c0 3.4 2.7 6.2 6 6.6V17c0 .6.4 1 1 1s1-.4 1-1v-1.7c1-.1 1.8-.5 2.6-1L14.7 17l1.3-1.3L1.3 1.7z"
                                />
                              </svg>
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </React.Fragment>
            );
          })}
          {dropTarget === channels.length && (
            <div className="powerchat-drop-indicator" />
          )}
          {/* Drop zone at end of list */}
          <div
            className="powerchat-drop-zone"
            onDragOver={(e) => handleDragOver(e, channels.length)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, channels.length)}
          />
          {children}
        </>
      )}
    </div>
  );
}
