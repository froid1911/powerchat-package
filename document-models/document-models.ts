import type { DocumentModelModule } from "document-model";
import { Channel as ChannelV1 } from "./channel/v1/module.js";
import { Chat as ChatV1 } from "./chat/v1/module.js";
import { Group as GroupV1 } from "./group/v1/module.js";
import { Voice as VoiceV1 } from "./voice/v1/module.js";

export const documentModels: DocumentModelModule<any>[] = [
  ChannelV1,
  ChatV1,
  GroupV1,
  VoiceV1,
];
