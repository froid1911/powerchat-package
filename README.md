# PowerChat

A Discord-like team communication app built on [Powerhouse](https://www.powerhouse.inc/) document models. Replaces Discord for team chat with channels, voice rooms, emoji reactions, and a dark-themed UI -- all backed by Powerhouse's document-driven architecture.

## Features

- **Text channels** with message history, reactions, reply threads, link previews, and GIF embeds
- **Voice channels** with peer-to-peer WebRTC audio, mute/deafen controls, mic test, and sound effects
- **Channel groups** with drag-and-drop reordering (like Discord categories)
- **Permissions** -- public/private channels, role-based access (Owner, Admin, Write, Read)
- **Member management** with autocomplete search and role assignment
- **Drive app** -- sidebar with channel navigation, mobile hamburger menu
- **Dark theme** matching Discord's aesthetic

## Architecture

PowerChat uses four document models, each with a single responsibility:

| Document Model | Extension | Purpose |
|---|---|---|
| `powerchat/channel` | `.chat` | Channel permissions, participants, visibility, type (text/voice) |
| `powerchat/chat` | `.pchat` | Message history, reactions, pins. Links to a channel via `channelId` |
| `powerchat/group` | `.pgrp` | Channel groups with ordered channel lists |
| `powerchat/voice` | `.pvc` | Voice room state, active participants, WebRTC signaling |

### Editors

| Editor | Type | Targets |
|---|---|---|
| **PowerChat** | Drive app | `powerhouse/document-drive` -- the sidebar + channel navigation |
| **PowerChat Editor** | Document editor | `powerchat/chat` -- text channel chat UI |
| **PowerChat Voice** | Document editor | `powerchat/voice` -- voice room with controls |

### How channels work

Each channel in the drive consists of multiple linked documents:

```
Channel (permissions)  <--channelId--  Chat (messages)
                       <--channelId--  Voice (audio room)
Group (ordering)  --channelIds-->  [Channel, Channel, ...]
```

The drive app reads channel docs for the sidebar (names, visibility, participants), and when you click one, it opens the linked chat or voice document in the editor.

## Getting started

### Prerequisites

- Node.js 20+
- [Powerhouse CLI](https://www.npmjs.com/package/ph-cmd) (`npm install -g ph-cmd`)

### Development

```bash
npm install
ph vetra          # Start local dev environment (Vetra Studio + Switchboard)
```

Open `http://localhost:3000` to access Connect with the PowerChat editors.

### Build and publish

```bash
ph build
ph publish --registry https://registry.dev.vetra.io --tag dev
```

### Deploy to a Switchboard

Set the environment variable on your Switchboard:

```
PH_REGISTRY_URL=https://registry.dev.vetra.io
PH_REGISTRY_PACKAGES=powerchat-package@1.0.0-dev.4
```

Create a drive with the PowerChat app via GraphQL:

```graphql
mutation {
  DocumentDrive {
    createDocument(name: "PowerChat", preferredEditor: "power-chat") {
      id
    }
  }
}
```

### Scripts

| Command | Description |
|---|---|
| `ph vetra` | Start local dev environment |
| `ph build` | Build the package |
| `npm run test` | Run tests |
| `npm run tsc` | TypeScript type check |
| `npm run lint:fix` | Lint and auto-fix |

## Voice channels

Voice channels use WebRTC for peer-to-peer audio with the Switchboard's document sync as the signaling layer:

1. User joins voice channel (document operation syncs to all clients)
2. Peers discover each other through the voice document's `activeParticipants`
3. WebRTC offers/answers/ICE candidates are exchanged via `SEND_SIGNAL` operations
4. Audio flows directly browser-to-browser (not through the server)
5. Google STUN servers handle NAT traversal

## License

AGPL-3.0-only
