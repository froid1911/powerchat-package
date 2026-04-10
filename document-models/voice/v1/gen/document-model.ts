import type { DocumentModelGlobalState } from "document-model";

export const documentModel: DocumentModelGlobalState = {
  id: "powerchat/voice",
  name: "Voice",
  author: {
    name: "Powerhouse",
    website: "https://www.powerhouse.inc/",
  },
  extension: "pvc",
  description:
    "Voice channel state for PowerChat. Tracks active participants, mute/deafen states, and peer signaling.",
  specifications: [
    {
      state: {
        local: {
          schema: "",
          examples: [],
          initialValue: "",
        },
        global: {
          schema:
            "type VoiceParticipant {\n  id: OID!\n  name: String!\n  avatar: String\n  joinedAt: DateTime!\n  isMuted: Boolean!\n  isDeafened: Boolean!\n}\n\ntype Signal {\n  id: OID!\n  fromPeerId: OID!\n  toPeerId: OID!\n  signalType: String!\n  data: String!\n  timestamp: DateTime!\n}\n\ntype VoiceState {\n  channelId: PHID\n  activeParticipants: [VoiceParticipant!]!\n  maxParticipants: Int\n  signals: [Signal!]!\n}",
          examples: [],
          initialValue:
            '{"channelId": null, "activeParticipants": [], "maxParticipants": null, "signals": []}',
        },
      },
      modules: [
        {
          id: "mod-config",
          name: "config",
          description: "Voice channel configuration",
          operations: [
            {
              id: "op-set-channel-id",
              name: "SET_CHANNEL_ID",
              description: "Links this voice room to a channel",
              schema: "input SetChannelIdInput {\n  channelId: PHID!\n}",
              template: "Links this voice room to a channel",
              reducer: "state.channelId = action.input.channelId;",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "op-set-max-participants",
              name: "SET_MAX_PARTICIPANTS",
              description: "Sets the maximum number of participants",
              schema:
                "input SetMaxParticipantsInput {\n  maxParticipants: Int\n}",
              template: "Sets the maximum number of participants",
              reducer:
                "state.maxParticipants = action.input.maxParticipants || null;",
              errors: [],
              examples: [],
              scope: "global",
            },
          ],
        },
        {
          id: "mod-voice",
          name: "voice",
          description: "Voice channel participant operations",
          operations: [
            {
              id: "op-join-voice",
              name: "JOIN_VOICE",
              description: "Adds a participant to the voice channel",
              schema:
                "input JoinVoiceInput {\n  id: OID!\n  name: String!\n  avatar: String\n  joinedAt: DateTime!\n}",
              template: "Adds a participant to the voice channel",
              reducer:
                "if (state.maxParticipants && state.activeParticipants.length >= state.maxParticipants) {\n  throw new VoiceChannelFullError('Voice channel is full');\n}\nconst existing = state.activeParticipants.find(p => p.id === action.input.id);\nif (existing) {\n  throw new AlreadyInVoiceError('Already in voice channel');\n}\nstate.activeParticipants.push({\n  id: action.input.id,\n  name: action.input.name,\n  avatar: action.input.avatar || null,\n  joinedAt: action.input.joinedAt,\n  isMuted: false,\n  isDeafened: false,\n});",
              errors: [
                {
                  id: "err-full",
                  name: "VoiceChannelFullError",
                  code: "VOICE_CHANNEL_FULL",
                  description: "Voice channel is at max capacity",
                  template: "",
                },
                {
                  id: "err-already-in",
                  name: "AlreadyInVoiceError",
                  code: "ALREADY_IN_VOICE",
                  description: "Already in voice channel",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-leave-voice",
              name: "LEAVE_VOICE",
              description: "Removes a participant from the voice channel",
              schema: "input LeaveVoiceInput {\n  participantId: OID!\n}",
              template: "Removes a participant from the voice channel",
              reducer:
                "const index = state.activeParticipants.findIndex(p => p.id === action.input.participantId);\nif (index === -1) {\n  throw new NotInVoiceError('Not in voice channel');\n}\nstate.activeParticipants.splice(index, 1);\nstate.signals = state.signals.filter(s => s.fromPeerId !== action.input.participantId && s.toPeerId !== action.input.participantId);",
              errors: [
                {
                  id: "err-not-in-leave",
                  name: "NotInVoiceError",
                  code: "NOT_IN_VOICE",
                  description: "Not in voice channel",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-mute",
              name: "MUTE",
              description: "Mutes a participant",
              schema: "input MuteInput {\n  participantId: OID!\n}",
              template: "Mutes a participant",
              reducer:
                "const participant = state.activeParticipants.find(p => p.id === action.input.participantId);\nif (!participant) {\n  throw new NotInVoiceError('Not in voice channel');\n}\nparticipant.isMuted = true;",
              errors: [
                {
                  id: "err-not-in-mute",
                  name: "NotInVoiceError",
                  code: "NOT_IN_VOICE",
                  description: "Not in voice channel",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-unmute",
              name: "UNMUTE",
              description: "Unmutes a participant",
              schema: "input UnmuteInput {\n  participantId: OID!\n}",
              template: "Unmutes a participant",
              reducer:
                "const participant = state.activeParticipants.find(p => p.id === action.input.participantId);\nif (!participant) {\n  throw new NotInVoiceError('Not in voice channel');\n}\nparticipant.isMuted = false;",
              errors: [
                {
                  id: "err-not-in-unmute",
                  name: "NotInVoiceError",
                  code: "NOT_IN_VOICE",
                  description: "Not in voice channel",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-deafen",
              name: "DEAFEN",
              description: "Deafens a participant",
              schema: "input DeafenInput {\n  participantId: OID!\n}",
              template: "Deafens a participant",
              reducer:
                "const participant = state.activeParticipants.find(p => p.id === action.input.participantId);\nif (!participant) {\n  throw new NotInVoiceError('Not in voice channel');\n}\nparticipant.isDeafened = true;\nparticipant.isMuted = true;",
              errors: [
                {
                  id: "err-not-in-deafen",
                  name: "NotInVoiceError",
                  code: "NOT_IN_VOICE",
                  description: "Not in voice channel",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
            {
              id: "op-undeafen",
              name: "UNDEAFEN",
              description: "Undeafens a participant",
              schema: "input UndeafenInput {\n  participantId: OID!\n}",
              template: "Undeafens a participant",
              reducer:
                "const participant = state.activeParticipants.find(p => p.id === action.input.participantId);\nif (!participant) {\n  throw new NotInVoiceError('Not in voice channel');\n}\nparticipant.isDeafened = false;",
              errors: [
                {
                  id: "err-not-in-undeafen",
                  name: "NotInVoiceError",
                  code: "NOT_IN_VOICE",
                  description: "Not in voice channel",
                  template: "",
                },
              ],
              examples: [],
              scope: "global",
            },
          ],
        },
        {
          id: "mod-signaling",
          name: "signaling",
          description: "WebRTC signaling operations for peer-to-peer audio",
          operations: [
            {
              id: "op-send-signal",
              name: "SEND_SIGNAL",
              description:
                "Sends a WebRTC signaling message to a specific peer",
              schema:
                "input SendSignalInput {\n  id: OID!\n  fromPeerId: OID!\n  toPeerId: OID!\n  signalType: String!\n  data: String!\n  timestamp: DateTime!\n}",
              template: "Sends a WebRTC signaling message to a specific peer",
              reducer:
                "state.signals.push({\n  id: action.input.id,\n  fromPeerId: action.input.fromPeerId,\n  toPeerId: action.input.toPeerId,\n  signalType: action.input.signalType,\n  data: action.input.data,\n  timestamp: action.input.timestamp,\n});",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "op-clear-signals",
              name: "CLEAR_SIGNALS",
              description: "Clears processed signals for a peer",
              schema: "input ClearSignalsInput {\n  peerId: OID!\n}",
              template: "Clears processed signals for a peer",
              reducer:
                "state.signals = state.signals.filter(s => s.toPeerId !== action.input.peerId);",
              errors: [],
              examples: [],
              scope: "global",
            },
          ],
        },
      ],
      version: 1,
      changeLog: [],
    },
  ],
};
