import React from "react";

interface ReactionBadgeProps {
  emoji: string;
  count: number;
  isActive: boolean;
  onClick: () => void;
}

export function ReactionBadge({
  emoji,
  count,
  isActive,
  onClick,
}: ReactionBadgeProps) {
  return (
    <button
      className={`powerchat-reaction ${isActive ? "active" : ""}`}
      onClick={onClick}
    >
      <span>{emoji}</span>
      <span className="powerchat-reaction-count">{count}</span>
    </button>
  );
}
