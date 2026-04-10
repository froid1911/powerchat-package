import React from "react";
import type { Participant } from "document-models/channel/v1";
import { Avatar } from "./Avatar.js";

interface MemberListProps {
  participants: Participant[];
}

function groupByRole(participants: Participant[]) {
  const groups: Record<string, Participant[]> = {};
  for (const p of participants) {
    const role = p.role;
    if (!(role in groups)) groups[role] = [];
    groups[role].push(p);
  }
  return groups;
}

const ROLE_ORDER = ["OWNER", "ADMIN", "MEMBER", "GUEST"];
const ROLE_LABELS: Record<string, string> = {
  OWNER: "Owner",
  ADMIN: "Admin",
  MEMBER: "Members",
  GUEST: "Guests",
};

export function MemberList({ participants }: MemberListProps) {
  const groups = groupByRole(participants);

  return (
    <div className="powerchat-members">
      {ROLE_ORDER.filter((role) => groups[role] && groups[role].length > 0).map(
        (role) => (
          <div key={role} className="powerchat-member-group">
            <div className="powerchat-member-role">
              {ROLE_LABELS[role] || role} &mdash; {groups[role].length}
            </div>
            {groups[role].map((p) => (
              <div key={p.id} className="powerchat-member-item">
                <Avatar name={p.name} size={32} />
                <div className="powerchat-member-info">
                  <span className="powerchat-member-name">{p.name}</span>
                  <span className="powerchat-member-role-badge">{p.role}</span>
                </div>
              </div>
            ))}
          </div>
        ),
      )}
      {participants.length === 0 && (
        <div className="powerchat-empty-members">No members yet</div>
      )}
    </div>
  );
}
