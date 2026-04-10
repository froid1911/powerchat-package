import React, { useState, useMemo, useRef } from "react";
import type {
  Participant,
  ParticipantRole,
  ChannelVisibility,
} from "document-models/channel/v1";
import { Avatar } from "./Avatar.js";

interface KnownUser {
  id: string;
  name: string;
  avatar: string | null | undefined;
}

interface ChannelSettingsProps {
  visibility: ChannelVisibility;
  participants: Participant[];
  knownUsers: KnownUser[];
  onChangeVisibility: (visibility: ChannelVisibility) => void;
  onChangeRole: (participantId: string, role: ParticipantRole) => void;
  onRemoveParticipant: (participantId: string) => void;
  onAddMember: (user: KnownUser, role: ParticipantRole) => void;
  onClose: () => void;
}

const ROLES: { value: ParticipantRole; label: string; description: string }[] =
  [
    { value: "OWNER", label: "Owner", description: "Full control" },
    {
      value: "ADMIN",
      label: "Admin",
      description: "Manage channel and members",
    },
    { value: "MEMBER", label: "Write", description: "Read and send messages" },
    { value: "GUEST", label: "Read", description: "View messages only" },
  ];

function AddMemberInput({
  participants,
  knownUsers,
  onAddMember,
}: {
  participants: Participant[];
  knownUsers: KnownUser[];
  onAddMember: (user: KnownUser, role: ParticipantRole) => void;
}) {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedRole, setSelectedRole] = useState<ParticipantRole>("MEMBER");
  const inputRef = useRef<HTMLInputElement>(null);

  const participantIds = useMemo(
    () => new Set(participants.map((p) => p.id)),
    [participants],
  );

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return knownUsers.filter(
      (u) =>
        !participantIds.has(u.id) &&
        (u.name.toLowerCase().includes(q) || u.id.toLowerCase().includes(q)),
    );
  }, [query, knownUsers, participantIds]);

  const handleSelect = (user: KnownUser) => {
    onAddMember(user, selectedRole);
    setQuery("");
    setShowDropdown(false);
    inputRef.current?.focus();
  };

  return (
    <div className="powerchat-add-member">
      <div className="powerchat-add-member-row">
        <div className="powerchat-add-member-input-wrap">
          <input
            ref={inputRef}
            className="powerchat-add-member-input"
            type="text"
            placeholder="Search users to add..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => {
              // delay to allow click on dropdown
              setTimeout(() => setShowDropdown(false), 200);
            }}
          />
          {showDropdown && suggestions.length > 0 && (
            <div className="powerchat-add-member-dropdown">
              {suggestions.map((user) => (
                <button
                  key={user.id}
                  className="powerchat-add-member-option"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleSelect(user)}
                >
                  <Avatar name={user.name} size={24} />
                  <div className="powerchat-add-member-option-info">
                    <span className="powerchat-add-member-option-name">
                      {user.name}
                    </span>
                    <span className="powerchat-add-member-option-id">
                      {user.id.length > 30
                        ? `${user.id.slice(0, 12)}...${user.id.slice(-8)}`
                        : user.id}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
          {showDropdown && query.trim() && suggestions.length === 0 && (
            <div className="powerchat-add-member-dropdown">
              <div className="powerchat-add-member-empty">
                No matching users found
              </div>
            </div>
          )}
        </div>
        <select
          className="powerchat-settings-role-select"
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value as ParticipantRole)}
        >
          {ROLES.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function ChannelSettings({
  visibility,
  participants,
  knownUsers,
  onChangeVisibility,
  onChangeRole,
  onRemoveParticipant,
  onAddMember,
  onClose,
}: ChannelSettingsProps) {
  return (
    <div className="powerchat-settings-overlay" onClick={onClose}>
      <div
        className="powerchat-settings-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="powerchat-settings-header">
          <h3>Channel Settings</h3>
          <button className="powerchat-settings-close" onClick={onClose}>
            {"\u2715"}
          </button>
        </div>

        <div className="powerchat-settings-section">
          <h4>Visibility</h4>
          <div className="powerchat-settings-toggle-group">
            <button
              className={`powerchat-settings-toggle ${visibility === "PUBLIC" ? "active" : ""}`}
              onClick={() => onChangeVisibility("PUBLIC")}
            >
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path
                  fill="currentColor"
                  d="M5.88 5.88a3 3 0 1 0 4.24 4.24 3 3 0 0 0-4.24-4.24zM8 1a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 1zm0 11a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 12zm7-4a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM4 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 4 8z"
                />
              </svg>
              <span>Public</span>
            </button>
            <button
              className={`powerchat-settings-toggle ${visibility === "PRIVATE" ? "active" : ""}`}
              onClick={() => onChangeVisibility("PRIVATE")}
            >
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path
                  fill="currentColor"
                  d="M13 6h-1V4.5C12 2.019 9.981 0 7.5 0S3 2.019 3 4.5V6H2a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1zM4.5 4.5C4.5 2.846 5.846 1.5 7.5 1.5S10.5 2.846 10.5 4.5V6h-6V4.5z"
                />
              </svg>
              <span>Private</span>
            </button>
          </div>
          <p className="powerchat-settings-hint">
            {visibility === "PUBLIC"
              ? "Anyone can see and join this channel."
              : "Only invited members can see this channel."}
          </p>
        </div>

        <div className="powerchat-settings-section">
          <h4>Add Member</h4>
          <AddMemberInput
            participants={participants}
            knownUsers={knownUsers}
            onAddMember={onAddMember}
          />
        </div>

        <div className="powerchat-settings-section">
          <h4>Members ({participants.length})</h4>
          <div className="powerchat-settings-members">
            {participants.map((p) => (
              <div key={p.id} className="powerchat-settings-member">
                <Avatar name={p.name} size={32} />
                <div className="powerchat-settings-member-info">
                  <span className="powerchat-settings-member-name">
                    {p.name}
                  </span>
                </div>
                <select
                  className="powerchat-settings-role-select"
                  value={p.role}
                  onChange={(e) =>
                    onChangeRole(p.id, e.target.value as ParticipantRole)
                  }
                >
                  {ROLES.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
                <button
                  className="powerchat-settings-remove"
                  onClick={() => onRemoveParticipant(p.id)}
                  title="Remove member"
                >
                  {"\u2715"}
                </button>
              </div>
            ))}
            {participants.length === 0 && (
              <p className="powerchat-settings-hint">
                No members yet. Add members above or they join automatically
                when sending a message.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
