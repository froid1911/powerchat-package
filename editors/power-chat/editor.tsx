import {
  setSelectedNode,
  useSetPHAppConfig,
  useSelectedNode,
  useRenownAuth,
} from "@powerhousedao/reactor-browser";
import type { EditorProps } from "document-model";
import { useChannelDocumentsInSelectedDrive } from "document-models/channel";
import { useChatDocumentsInSelectedDrive } from "document-models/chat";
import { useGroupDocumentsInSelectedDrive } from "document-models/group";
import { useVoiceDocumentsInSelectedDrive } from "document-models/voice";
import type { ChannelDocument } from "document-models/channel/v1";
import type { GroupDocument } from "document-models/group/v1";
import type { VoiceParticipant } from "document-models/voice/v1";
import React, { useState, useMemo, useCallback } from "react";
import { editorConfig } from "./config.js";
import { PowerChatStyles } from "../power-chat-editor/components/PowerChatStyles.js";
import { ChannelList } from "./components/ChannelList.js";
import { CreateChannel } from "./components/CreateChannel.js";
import { CreateGroup } from "./components/CreateGroup.js";

interface SidebarGroup {
  id: string | null;
  name: string;
  channels: ChannelDocument[];
}

function buildSidebarGroups(
  groups: GroupDocument[],
  channels: ChannelDocument[],
  currentUserId: string | undefined,
): SidebarGroup[] {
  const channelMap = new Map(channels.map((ch) => [ch.header.id, ch]));

  const isVisible = (ch: ChannelDocument) => {
    if (ch.state.global.visibility !== "PRIVATE") return true;
    if (!currentUserId) return false;
    return ch.state.global.participants.some((p) => p.id === currentUserId);
  };

  const usedChannelIds = new Set<string>();
  const result: SidebarGroup[] = [];

  for (const group of groups) {
    const groupChannels: ChannelDocument[] = [];
    for (const chId of group.state.global.channelIds) {
      const ch = channelMap.get(chId);
      if (ch && isVisible(ch)) {
        groupChannels.push(ch);
        usedChannelIds.add(chId);
      }
    }
    result.push({
      id: group.header.id,
      name: group.state.global.name || group.header.name || "Unnamed Group",
      channels: groupChannels,
    });
  }

  const ungrouped = channels.filter(
    (ch) => !usedChannelIds.has(ch.header.id) && isVisible(ch),
  );
  if (ungrouped.length > 0) {
    result.push({
      id: null,
      name: "Channels",
      channels: ungrouped,
    });
  }

  return result;
}

export default function Editor({ children }: EditorProps) {
  useSetPHAppConfig(editorConfig);

  const allChannels = useChannelDocumentsInSelectedDrive();
  const allChats = useChatDocumentsInSelectedDrive();
  const allGroups = useGroupDocumentsInSelectedDrive();
  const allVoice = useVoiceDocumentsInSelectedDrive();
  const selectedNode = useSelectedNode();
  const auth = useRenownAuth();
  const currentUserId = auth.user?.did;

  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(
    new Set(),
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarGroups = useMemo(
    () => buildSidebarGroups(allGroups || [], allChannels || [], currentUserId),
    [allGroups, allChannels, currentUserId],
  );

  // Map channelId -> voice participants for sidebar display
  const voiceParticipants = useMemo(() => {
    const map = new Map<string, VoiceParticipant[]>();
    for (const v of allVoice || []) {
      const chId = v.state.global.channelId;
      if (chId && v.state.global.activeParticipants.length > 0) {
        map.set(chId, v.state.global.activeParticipants);
      }
    }
    return map;
  }, [allVoice]);

  // Map channelId -> doc id (chat or voice) for navigation
  const channelToDocId = useMemo(() => {
    const map = new Map<string, string>();
    for (const chat of allChats || []) {
      const chId = chat.state.global.channelId;
      if (chId) map.set(chId, chat.header.id);
    }
    for (const voice of allVoice || []) {
      const chId = voice.state.global.channelId;
      if (chId) map.set(chId, voice.header.id);
    }
    return map;
  }, [allChats, allVoice]);

  const showDocumentEditor = !!children;

  const toggleGroup = useCallback((key: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }, []);

  const handleSelectChannel = useCallback(
    (channelDocId: string) => {
      const docId = channelToDocId.get(channelDocId);
      if (docId) {
        setSelectedNode(docId);
      } else {
        setSelectedNode(channelDocId);
      }
      setSidebarOpen(false);
    },
    [channelToDocId],
  );

  const activeChannelId = useMemo(() => {
    if (!selectedNode) return null;
    // Check chats
    const selectedChat = (allChats || []).find(
      (c) => c.header.id === selectedNode.id,
    );
    if (selectedChat?.state.global.channelId) {
      return selectedChat.state.global.channelId;
    }
    // Check voice docs
    const selectedVoice = (allVoice || []).find(
      (v) => v.header.id === selectedNode.id,
    );
    if (selectedVoice?.state.global.channelId) {
      return selectedVoice.state.global.channelId;
    }
    return selectedNode.id;
  }, [selectedNode, allChats]);

  return (
    <div className="powerchat-root">
      <PowerChatStyles />
      <div className="powerchat-container">
        {sidebarOpen && (
          <div
            className="powerchat-sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <div className={`powerchat-sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="powerchat-sidebar-header">
            <h2>PowerChat</h2>
          </div>
          <div className="powerchat-sidebar-channels">
            {sidebarGroups.map((group) => {
              const groupKey = group.id || "__ungrouped__";
              return (
                <ChannelList
                  key={groupKey}
                  groupId={group.id}
                  groupName={group.name}
                  channels={group.channels}
                  activeChannelId={activeChannelId}
                  isCollapsed={collapsedGroups.has(groupKey)}
                  onToggle={() => toggleGroup(groupKey)}
                  onSelectChannel={handleSelectChannel}
                  voiceParticipants={voiceParticipants}
                >
                  {group.id && <CreateChannel groupId={group.id} />}
                </ChannelList>
              );
            })}
            {sidebarGroups.length === 0 && (
              <div className="powerchat-empty-channels">
                <p>No channels yet</p>
                <p className="powerchat-text-muted">
                  Create a group to get started
                </p>
              </div>
            )}
            <div style={{ padding: "8px 8px 0" }}>
              <CreateChannel groupId={null} />
              <div style={{ height: 4 }} />
              <CreateGroup />
            </div>
          </div>
        </div>
        <div className="powerchat-main">
          <button
            className="powerchat-mobile-menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          </button>
          {showDocumentEditor ? (
            children
          ) : (
            <div className="powerchat-no-channel">
              <div className="powerchat-no-channel-inner">
                <div className="powerchat-no-channel-icon">{"#"}</div>
                <h3>Select a channel</h3>
                <p>Pick a channel from the sidebar to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
