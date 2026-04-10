import {
  addDocument,
  dispatchActions,
  setSelectedNode,
  useSelectedDrive,
} from "@powerhousedao/reactor-browser";
import { setChannelId as setChatChannelId } from "../../../document-models/chat/v1/gen/config/creators.js";
import { setChannelId as setVoiceChannelId } from "../../../document-models/voice/v1/gen/config/creators.js";
import {
  setChannelName,
  setChannelType,
} from "../../../document-models/channel/v1/gen/channel/creators.js";
import { addChannel } from "../../../document-models/group/v1/gen/group/creators.js";
import { useState } from "react";

interface CreateChannelProps {
  groupId: string | null;
}

type ChannelKind = "text" | "voice";

export function CreateChannel({ groupId }: CreateChannelProps) {
  const [selectedDrive] = useSelectedDrive();
  const [isCreating, setIsCreating] = useState(false);
  const [showInput, setShowInput] = useState<ChannelKind | null>(null);
  const [name, setName] = useState("");

  const handleCreate = async () => {
    const trimmed = name.trim();
    if (!trimmed || isCreating || !showInput) return;

    const kind = showInput;
    setIsCreating(true);
    try {
      const driveId = selectedDrive.header.id;

      // 1. Create channel doc (permissions)
      const channelNode = await addDocument(
        driveId,
        trimmed,
        "powerchat/channel",
      );

      // 2. Set channel name and type
      await dispatchActions(setChannelName({ name: trimmed }), channelNode.id);
      if (kind === "voice") {
        await dispatchActions(
          setChannelType({ channelType: "VOICE" }),
          channelNode.id,
        );
      }

      // 3. Create the linked doc (chat or voice)
      let linkedDocId: string;
      if (kind === "voice") {
        const voiceNode = await addDocument(
          driveId,
          `${trimmed} (voice)`,
          "powerchat/voice",
        );
        await dispatchActions(
          setVoiceChannelId({ channelId: channelNode.id }),
          voiceNode.id,
        );
        linkedDocId = voiceNode.id;
      } else {
        const chatNode = await addDocument(
          driveId,
          `${trimmed} (chat)`,
          "powerchat/chat",
        );
        await dispatchActions(
          setChatChannelId({ channelId: channelNode.id }),
          chatNode.id,
        );
        linkedDocId = chatNode.id;
      }

      // 4. Add to group if specified
      if (groupId) {
        await dispatchActions(
          addChannel({ channelId: channelNode.id }),
          groupId,
        );
      }

      // 5. Open it
      setSelectedNode(linkedDocId);

      setName("");
      setShowInput(null);
    } catch (e) {
      console.error("Failed to create channel:", e);
    } finally {
      setIsCreating(false);
    }
  };

  if (showInput) {
    return (
      <div className="powerchat-create-inline">
        <div className="powerchat-create-input-row">
          <span className="powerchat-create-input-icon">
            {showInput === "voice" ? (
              <svg width="14" height="14" viewBox="0 0 16 16">
                <path
                  fill="#23a559"
                  d="M6 4v8l-3-3H1v-2h2l3-3zm4.5 4a2.5 2.5 0 0 0-1.5-2.3v4.6A2.5 2.5 0 0 0 10.5 8zm-1.5-4.8v1.1A4 4 0 0 1 12 8a4 4 0 0 1-3 3.9v1.1A5 5 0 0 0 13 8a5 5 0 0 0-4-4.8z"
                />
              </svg>
            ) : (
              <span style={{ color: "#949ba4", fontWeight: 600 }}>#</span>
            )}
          </span>
          <input
            className="powerchat-create-input"
            type="text"
            placeholder={
              showInput === "voice"
                ? "Voice channel name..."
                : "Channel name..."
            }
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCreate();
              if (e.key === "Escape") {
                setShowInput(null);
                setName("");
              }
            }}
            autoFocus
            disabled={isCreating}
          />
          <button
            className="powerchat-create-confirm"
            onClick={handleCreate}
            disabled={!name.trim() || isCreating}
          >
            {isCreating ? "..." : "\u2713"}
          </button>
          <button
            className="powerchat-create-cancel"
            onClick={() => {
              setShowInput(null);
              setName("");
            }}
          >
            {"\u2715"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="powerchat-create-inline">
      <button
        className="powerchat-create-btn-inline"
        onClick={() => setShowInput("text")}
      >
        <span style={{ fontWeight: 700, fontSize: 14 }}>#</span>
        <span>Add Text Channel</span>
      </button>
      <button
        className="powerchat-create-btn-inline"
        onClick={() => setShowInput("voice")}
      >
        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
          <path d="M6 4v8l-3-3H1v-2h2l3-3zm4.5 4a2.5 2.5 0 0 0-1.5-2.3v4.6A2.5 2.5 0 0 0 10.5 8zm-1.5-4.8v1.1A4 4 0 0 1 12 8a4 4 0 0 1-3 3.9v1.1A5 5 0 0 0 13 8a5 5 0 0 0-4-4.8z" />
        </svg>
        <span>Add Voice Channel</span>
      </button>
    </div>
  );
}
