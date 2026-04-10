import type { UpgradeManifest } from "document-model";
import { latestVersion, supportedVersions } from "./versions.js";

export const channelUpgradeManifest: UpgradeManifest<typeof supportedVersions> =
  {
    documentType: "powerchat/channel",
    latestVersion,
    supportedVersions,
    upgrades: {},
  };
