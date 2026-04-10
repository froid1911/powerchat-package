# PowerChat Design Spec

## Overview

PowerChat is a Discord-like team chat application built on Powerhouse document models. It replaces Discord for team communication with channels, categories, real-time messaging, emoji reactions, link previews, and a dark-themed UI.

## Architecture

### Document Model: `powerchat/channel` (`.chat`)

Each chat channel is a Powerhouse document. The drive serves as the "server" (equivalent to a Discord server). Channels are grouped by a `category` string field.

### Global State Schema

```graphql
enum ChannelVisibility {
  PUBLIC
  PRIVATE
}

enum ParticipantRole {
  OWNER
  ADMIN
  MEMBER
  GUEST
}

enum AttachmentType {
  IMAGE
  GIF
  LINK
  FILE
}

type Participant {
  id: OID!
  name: String!
  avatar: String
  role: ParticipantRole!
  joinedAt: DateTime!
}

type Reaction {
  id: OID!
  emoji: String!
  participantIds: [OID!]!
}

type Attachment {
  id: OID!
  type: AttachmentType!
  url: URL!
  title: String
  description: String
  thumbnailUrl: String
}

type Message {
  id: OID!
  authorId: OID!
  content: String!
  timestamp: DateTime!
  edited: Boolean!
  editedAt: DateTime
  replyToId: OID
  reactions: [Reaction!]!
  attachments: [Attachment!]!
}

type ChannelState {
  name: String
  description: String
  category: String
  topic: String
  visibility: ChannelVisibility!
  participants: [Participant!]!
  messages: [Message!]!
  pinnedMessageIds: [String!]!
}
```

Initial state: `{ visibility: "PUBLIC", participants: [], messages: [], pinnedMessageIds: [] }`

### Modules & Operations

#### Module: `channel`

| Operation | Purpose | Key Inputs |
|-----------|---------|------------|
| SET_CHANNEL_NAME | Rename channel | name: String! |
| SET_CHANNEL_DESCRIPTION | Update description | description: String! |
| SET_CHANNEL_CATEGORY | Move to category group | category: String! |
| SET_CHANNEL_VISIBILITY | Toggle public/private | visibility: ChannelVisibility! |
| SET_CHANNEL_TOPIC | Set channel topic | topic: String! |

#### Module: `participants`

| Operation | Purpose | Key Inputs |
|-----------|---------|------------|
| ADD_PARTICIPANT | Add user to channel | id, name, avatar?, role, joinedAt |
| REMOVE_PARTICIPANT | Remove user | participantId: OID! |
| UPDATE_PARTICIPANT_ROLE | Change user's role | participantId: OID!, role: ParticipantRole! |

#### Module: `messages`

| Operation | Purpose | Key Inputs |
|-----------|---------|------------|
| SEND_MESSAGE | Post a message | id, authorId, content, timestamp, replyToId?, attachments? |
| EDIT_MESSAGE | Edit existing message | messageId, content, editedAt |
| DELETE_MESSAGE | Remove a message | messageId |
| PIN_MESSAGE | Pin to channel | messageId |
| UNPIN_MESSAGE | Unpin from channel | messageId |
| ADD_REACTION | React with emoji | id, messageId, emoji, participantId |
| REMOVE_REACTION | Remove reaction | messageId, emoji, participantId |

### Error Types

- **ChannelNotFoundError** - Referenced channel doesn't exist
- **ParticipantNotFoundError** - Referenced participant not in channel
- **DuplicateParticipantError** - Participant already in channel
- **MessageNotFoundError** - Referenced message doesn't exist
- **MessageAlreadyPinnedError** - Message is already pinned
- **MessageNotPinnedError** - Message is not pinned (for unpin)
- **UnauthorizedError** - User lacks permission for action

## Editor: PowerChat Editor

### Layout (Discord-like)

```
+------------------+----------------------------------------+------------------+
| SIDEBAR (240px)  | MAIN CHAT AREA                         | MEMBER LIST      |
|                  |                                        | (optional 240px) |
| [Server Name]    | #channel-name > Topic text             |                  |
|                  |----------------------------------------| @user1 (online)  |
| > CATEGORY 1     | [Avatar] Username    12:34 PM          | @user2 (offline) |
|   # general      | Message content here...                |                  |
|   # random       |   [Reply] [React] [Pin] [...]          |                  |
|                  |                                        |                  |
| > CATEGORY 2     | [Avatar] Username    12:35 PM          |                  |
|   # dev          | Check this out: https://example.com    |                  |
|   🔒 private-ch  | +----------------------------------+   |                  |
|                  | | Link Preview Card               |   |                  |
|                  | | Title + Description + Thumb     |   |                  |
|                  | +----------------------------------+   |                  |
|                  |                                        |                  |
|                  |----------------------------------------|                  |
|                  | [+] [😀] Type a message...    [Send]  |                  |
+------------------+----------------------------------------+------------------+
```

### Visual Design

- **Color palette**: Discord dark theme
  - Sidebar: `#1e1f22`
  - Main: `#313338`
  - Input area: `#383a40`
  - Text primary: `#f2f3f5`
  - Text secondary: `#949ba4`
  - Accent: `#5865f2` (Discord blurple)
  - Online: `#23a559`
  - Danger: `#f23f43`

- **Typography**: System font stack, 14-16px base
- **Icons**: Hash (#) for public channels, lock for private
- **Avatars**: Colored circles with initials (no external image deps)

### Features

1. **Channel Navigation**: Sidebar lists all channels grouped by category, click to switch
2. **Message History**: Scrollable message list with date separators
3. **Rich Input**: Text input with emoji picker button, send on Enter
4. **Emoji Reactions**: Click to add/remove reactions on messages, shown as badges below message
5. **Reply Threading**: Click reply on a message to quote it in your next message
6. **Link Previews**: URLs in messages render as preview cards (title, description, thumbnail)
7. **GIF Support**: GIF URLs render inline as animated images
8. **Pin Messages**: Pin important messages, view pinned messages list
9. **Member List**: Toggle-able right sidebar showing participants with roles and status
10. **Private Channels**: Lock icon, restricted to participants only

### Component Structure

```
PowerChatEditor/
├── PowerChatEditor.tsx          # Main editor component
├── components/
│   ├── Sidebar/
│   │   ├── Sidebar.tsx          # Channel sidebar
│   │   ├── CategoryGroup.tsx    # Collapsible category
│   │   └── ChannelItem.tsx      # Single channel link
│   ├── ChatArea/
│   │   ├── ChatArea.tsx         # Main chat container
│   │   ├── ChannelHeader.tsx    # Channel name + topic bar
│   │   ├── MessageList.tsx      # Scrollable message feed
│   │   ├── MessageItem.tsx      # Single message bubble
│   │   ├── MessageInput.tsx     # Input bar with emoji
│   │   ├── DateSeparator.tsx    # Date divider between messages
│   │   ├── LinkPreview.tsx      # URL preview card
│   │   └── EmojiPicker.tsx      # Emoji selection grid
│   ├── MemberList/
│   │   ├── MemberList.tsx       # Right sidebar member list
│   │   └── MemberItem.tsx       # Single member entry
│   └── shared/
│       ├── Avatar.tsx           # User avatar (initials-based)
│       └── ReactionBadge.tsx    # Emoji reaction count badge
```
