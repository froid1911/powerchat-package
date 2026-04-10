import type { UpgradeManifest } from "document-model";
import { channelUpgradeManifest } from "./channel/upgrades/upgrade-manifest.js";
import { chatUpgradeManifest } from "./chat/upgrades/upgrade-manifest.js";
import { groupUpgradeManifest } from "./group/upgrades/upgrade-manifest.js";
import { voiceUpgradeManifest } from "./voice/upgrades/upgrade-manifest.js";

export const upgradeManifests: UpgradeManifest<readonly number[]>[] = [
  channelUpgradeManifest,
  chatUpgradeManifest,
  groupUpgradeManifest,
  voiceUpgradeManifest,
];
