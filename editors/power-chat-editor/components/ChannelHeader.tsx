import React from "react";

interface ChannelHeaderProps {
  name: string;
  topic: string | null | undefined;
  visibility: string;
  participantCount: number;
  showMembers: boolean;
  onToggleMembers: () => void;
  onOpenSettings: () => void;
}

export function ChannelHeader({
  name,
  topic,
  visibility,
  participantCount,
  showMembers,
  onToggleMembers,
  onOpenSettings,
}: ChannelHeaderProps) {
  return (
    <div className="powerchat-header">
      <div className="powerchat-header-left">
        <span className="powerchat-header-icon">
          {visibility === "PRIVATE" ? (
            <svg width="20" height="20" viewBox="0 0 16 16">
              <path
                fill="currentColor"
                d="M13 6h-1V4.5C12 2.019 9.981 0 7.5 0S3 2.019 3 4.5V6H2a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1zM4.5 4.5C4.5 2.846 5.846 1.5 7.5 1.5S10.5 2.846 10.5 4.5V6h-6V4.5z"
              />
            </svg>
          ) : (
            <span className="powerchat-header-hash">#</span>
          )}
        </span>
        <h3 className="powerchat-header-name">{name || "unnamed"}</h3>
        {topic && (
          <>
            <span className="powerchat-header-divider">|</span>
            <span className="powerchat-header-topic">{topic}</span>
          </>
        )}
      </div>
      <div className="powerchat-header-right">
        <button
          className={`powerchat-header-btn ${showMembers ? "active" : ""}`}
          onClick={onToggleMembers}
          title="Toggle member list"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"
            />
          </svg>
          <span>{participantCount}</span>
        </button>
        <button
          className="powerchat-header-btn"
          onClick={onOpenSettings}
          title="Channel settings"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
