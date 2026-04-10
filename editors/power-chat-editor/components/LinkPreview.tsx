import React from "react";

interface LinkPreviewProps {
  url: string;
}

const GIF_EXTENSIONS = [".gif", ".gifv"];
const IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".svg"];

function isGifUrl(url: string): boolean {
  try {
    const pathname = new URL(url).pathname.toLowerCase();
    return (
      GIF_EXTENSIONS.some((ext) => pathname.endsWith(ext)) ||
      url.includes("giphy.com") ||
      url.includes("tenor.com/view")
    );
  } catch {
    return false;
  }
}

function isImageUrl(url: string): boolean {
  try {
    const pathname = new URL(url).pathname.toLowerCase();
    return IMAGE_EXTENSIONS.some((ext) => pathname.endsWith(ext));
  } catch {
    return false;
  }
}

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function LinkPreview({ url }: LinkPreviewProps) {
  if (isGifUrl(url)) {
    return (
      <div className="powerchat-media-preview">
        <img src={url} alt="GIF" loading="lazy" />
      </div>
    );
  }

  if (isImageUrl(url)) {
    return (
      <div className="powerchat-media-preview">
        <img src={url} alt="Image" loading="lazy" />
      </div>
    );
  }

  const domain = extractDomain(url);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="powerchat-link-preview"
    >
      <div className="powerchat-link-accent" />
      <div className="powerchat-link-body">
        <span className="powerchat-link-domain">{domain}</span>
        <span className="powerchat-link-url">{url}</span>
      </div>
    </a>
  );
}

const URL_REGEX = /https?:\/\/[^\s<]+/g;

export function extractUrls(text: string): string[] {
  return text.match(URL_REGEX) || [];
}

export function renderMessageContent(content: string): React.ReactNode {
  const urls = extractUrls(content);
  if (urls.length === 0) return content;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  for (const url of urls) {
    const idx = content.indexOf(url, lastIndex);
    if (idx > lastIndex) {
      parts.push(content.slice(lastIndex, idx));
    }
    parts.push(
      <a
        key={idx}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="powerchat-inline-link"
      >
        {url}
      </a>,
    );
    lastIndex = idx + url.length;
  }
  if (lastIndex < content.length) {
    parts.push(content.slice(lastIndex));
  }

  return <>{parts}</>;
}
