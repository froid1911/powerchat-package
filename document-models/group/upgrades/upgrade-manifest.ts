import type { UpgradeManifest } from "document-model";
import { latestVersion, supportedVersions } from "./versions.js";

export const groupUpgradeManifest: UpgradeManifest<typeof supportedVersions> = {
  documentType: "powerchat/group",
  latestVersion,
  supportedVersions,
  upgrades: {},
};
