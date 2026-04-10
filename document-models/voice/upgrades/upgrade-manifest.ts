import type { UpgradeManifest } from "document-model";
import { latestVersion, supportedVersions } from "./versions.js";

export const voiceUpgradeManifest: UpgradeManifest<typeof supportedVersions> = {
  documentType: "powerchat/voice",
  latestVersion,
  supportedVersions,
  upgrades: {},
};
