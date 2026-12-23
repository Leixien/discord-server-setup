# Blueprint format

Each file describes one type of server. The site reads it to draw the previews and to write the request, and I follow it when I build.

| Field | Meaning |
| --- | --- |
| `id`, `label` | The type, and its name in English and Italian |
| `server` | A made-up server name, used only in the previews |
| `roles` | Name, colour, what the role `sees` and what it `can` do |
| `categories` | In the order they appear, each with its channels |

**Who sees a category** (`seenBy`): `everyone`, `members` or `staff`. Each level also sees the ones before it.

**Channel kinds** (`kind`):

| Kind | Permissions |
| --- | --- |
| `text` | Whoever sees it can write |
| `readonly` | `@everyone` can't send messages, open threads or create polls |
| `voice` | Voice channel |
| `lobby` | Voice channel that opens a temporary room (`/setup room`) |
| `counter` | Locked voice channel whose name is a number (`/setup counters`) |

**Extras** (`feature`): `moderation`, `rooms`, `twitch` or `counters`. A category, channel or role with a `feature` appears only if the client picks it.

**Names.** Channels are `emoji┃name`, with `┃` as separator. Categories use a plain space: `emoji name`. Text channel names are lowercase with hyphens, as Discord requires.
