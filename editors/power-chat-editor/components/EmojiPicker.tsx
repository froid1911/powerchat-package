import React, { useState } from "react";

const EMOJI_CATEGORIES: Record<string, string[]> = {
  Smileys: [
    "\u{1F600}",
    "\u{1F603}",
    "\u{1F604}",
    "\u{1F601}",
    "\u{1F606}",
    "\u{1F605}",
    "\u{1F602}",
    "\u{1F923}",
    "\u{1F60A}",
    "\u{1F607}",
    "\u{1F642}",
    "\u{1F643}",
    "\u{1F609}",
    "\u{1F60C}",
    "\u{1F60D}",
    "\u{1F970}",
    "\u{1F618}",
    "\u{1F617}",
    "\u{1F619}",
    "\u{1F61A}",
    "\u{1F60B}",
    "\u{1F61B}",
    "\u{1F61C}",
    "\u{1F92A}",
    "\u{1F61D}",
    "\u{1F911}",
    "\u{1F917}",
    "\u{1F92D}",
    "\u{1F92B}",
    "\u{1F914}",
    "\u{1F910}",
    "\u{1F928}",
    "\u{1F610}",
    "\u{1F611}",
    "\u{1F636}",
    "\u{1F60F}",
    "\u{1F612}",
    "\u{1F644}",
    "\u{1F62C}",
    "\u{1F925}",
    "\u{1F60C}",
    "\u{1F614}",
    "\u{1F62A}",
    "\u{1F924}",
    "\u{1F634}",
    "\u{1F637}",
    "\u{1F912}",
    "\u{1F915}",
    "\u{1F922}",
    "\u{1F92E}",
    "\u{1F927}",
    "\u{1F975}",
    "\u{1F976}",
    "\u{1F974}",
    "\u{1F635}",
    "\u{1F92F}",
  ],
  Gestures: [
    "\u{1F44D}",
    "\u{1F44E}",
    "\u{1F44A}",
    "\u{270A}",
    "\u{1F91B}",
    "\u{1F91C}",
    "\u{1F44F}",
    "\u{1F64C}",
    "\u{1F450}",
    "\u{1F932}",
    "\u{1F91D}",
    "\u{1F64F}",
    "\u{270D}",
    "\u{1F485}",
    "\u{1F933}",
    "\u{1F4AA}",
    "\u{1F44B}",
    "\u{1F91A}",
    "\u{1F590}",
    "\u{270B}",
    "\u{1F596}",
    "\u{1F44C}",
    "\u{270C}",
    "\u{1F91E}",
    "\u{1F91F}",
    "\u{1F918}",
    "\u{1F448}",
    "\u{1F449}",
    "\u{1F446}",
    "\u{1F447}",
    "\u{261D}",
    "\u{1F91C}",
  ],
  Hearts: [
    "\u{2764}",
    "\u{1F9E1}",
    "\u{1F49B}",
    "\u{1F49A}",
    "\u{1F499}",
    "\u{1F49C}",
    "\u{1F5A4}",
    "\u{1F90D}",
    "\u{1F90E}",
    "\u{1F498}",
    "\u{1F49D}",
    "\u{1F496}",
    "\u{1F497}",
    "\u{1F493}",
    "\u{1F49E}",
    "\u{1F495}",
    "\u{1F48C}",
    "\u{1F49F}",
    "\u{2763}",
    "\u{1F494}",
  ],
  Objects: [
    "\u{1F525}",
    "\u{2B50}",
    "\u{1F31F}",
    "\u{1F4A5}",
    "\u{1F389}",
    "\u{1F38A}",
    "\u{1F4AF}",
    "\u{1F4A2}",
    "\u{1F4AC}",
    "\u{1F4AD}",
    "\u{1F4A4}",
    "\u{1F44B}",
    "\u{1F4E3}",
    "\u{1F514}",
    "\u{1F3B5}",
    "\u{1F3B6}",
    "\u{1F4A1}",
    "\u{1F4B0}",
    "\u{1F4CE}",
    "\u{1F4CB}",
    "\u{1F4C5}",
    "\u{1F4BB}",
    "\u{1F4F1}",
    "\u{1F50D}",
    "\u{1F512}",
    "\u{1F511}",
    "\u{1F6A9}",
    "\u{1F3C6}",
    "\u{1F3AF}",
    "\u{1F680}",
    "\u{2708}",
    "\u{1F30D}",
  ],
};

interface EmojiPickerProps {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

export function EmojiPicker({ onSelect, onClose }: EmojiPickerProps) {
  const [activeCategory, setActiveCategory] = useState("Smileys");
  const categories = Object.keys(EMOJI_CATEGORIES);

  return (
    <div
      className="powerchat-emoji-picker"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="powerchat-emoji-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`powerchat-emoji-tab ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="powerchat-emoji-grid">
        {EMOJI_CATEGORIES[activeCategory].map((emoji, i) => (
          <button
            key={i}
            className="powerchat-emoji-btn"
            onClick={() => {
              onSelect(emoji);
              onClose();
            }}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
