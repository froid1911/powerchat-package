import {
  addDocument,
  dispatchActions,
  useSelectedDrive,
} from "@powerhousedao/reactor-browser";
import { setGroupName } from "../../../document-models/group/v1/gen/group/creators.js";
import { useState } from "react";

export function CreateGroup() {
  const [selectedDrive] = useSelectedDrive();
  const [isCreating, setIsCreating] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [name, setName] = useState("");

  const handleCreate = async () => {
    const trimmed = name.trim();
    if (!trimmed || isCreating) return;

    setIsCreating(true);
    try {
      const driveId = selectedDrive.header.id;

      const groupNode = await addDocument(driveId, trimmed, "powerchat/group");

      await dispatchActions(setGroupName({ name: trimmed }), groupNode.id);

      setName("");
      setShowInput(false);
    } catch (e) {
      console.error("Failed to create group:", e);
    } finally {
      setIsCreating(false);
    }
  };

  if (showInput) {
    return (
      <div className="powerchat-create-section">
        <div className="powerchat-create-input-row">
          <input
            className="powerchat-create-input"
            type="text"
            placeholder="Group name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCreate();
              if (e.key === "Escape") {
                setShowInput(false);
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
              setShowInput(false);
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
    <div className="powerchat-create-section">
      <button
        className="powerchat-create-btn"
        onClick={() => setShowInput(true)}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <path d="M7 0a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2H8v5a1 1 0 1 1-2 0V8H1a1 1 0 0 1 0-2h5V1a1 1 0 0 1 1-1z" />
        </svg>
        <span>Add Group</span>
      </button>
    </div>
  );
}
