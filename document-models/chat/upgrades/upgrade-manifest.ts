import type { UpgradeManifest } from "document-model";
import { latestVersion, supportedVersions } from "./versions.js";

export const chatUpgradeManifest: UpgradeManifest<typeof supportedVersions> = {
  documentType: "powerchat/chat",
  latestVersion,
  supportedVersions,
  upgrades: {},
};
