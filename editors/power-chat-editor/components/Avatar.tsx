import React from "react";

const COLORS = [
  "#5865f2",
  "#57f287",
  "#fee75c",
  "#eb459e",
  "#ed4245",
  "#3ba55d",
  "#faa61a",
  "#9b59b6",
  "#e67e22",
  "#1abc9c",
];

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

function getInitials(name: string): string {
  // Handle hex addresses like "0x1AD3d...6b16C"
  if (name.startsWith("0x") || name.startsWith("0X")) {
    // Use the last 2 hex chars for a more unique look
    const clean = name.replace(/[^a-fA-F0-9]/g, "");
    return clean.slice(-2).toUpperCase();
  }

  // Handle "did:..." identifiers
  if (name.startsWith("did:")) {
    const clean = name.replace(/[^a-zA-Z0-9]/g, "");
    return clean.slice(-2).toUpperCase();
  }

  // Normal name: take first letter of first two words
  const words = name.trim().split(/\s+/);
  return words
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

interface AvatarProps {
  name: string;
  size?: number;
  className?: string;
}

export function Avatar({ name, size = 40, className = "" }: AvatarProps) {
  const color = COLORS[hashCode(name) % COLORS.length];
  const initials = getInitials(name);

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        fontSize: size * 0.4,
      }}
    >
      {initials}
    </div>
  );
}
