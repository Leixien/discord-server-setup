# Discord server setup

I set up and look after Discord servers: channels, roles, permissions, a moderation bot and Twitch alerts.

**[Plan your server](https://leixien.github.io/discord-server-setup/)** · [Leggi in italiano](README.it.md)

## What I do

- **Structure.** Channels grouped by topic, with text and voice together, and private areas that guests don't see.
- **Roles and permissions.** Each rank can do its job and nothing more.
- **Moderation.** Warns, timeouts, anti-flood and a log, with [Halcon](https://leixien.github.io/halcon-bot-landingpage/), the bot I wrote.
- **Voice rooms on demand.** Someone joins a channel, gets a room, and it disappears when it is empty.
- **Twitch alerts.** One message per stream, closed when the stream ends. Only people who want a ping get one.
- **Existing servers.** I send a list of changes first, and build after you agree.

To ask for a server, plan it on the site and send me the text on Discord (`leixien`), or [open a request here](https://github.com/Leixien/discord-server-setup/issues/new?template=server-request.yml). Requests on GitHub are public.

## What is in this repository

| Folder | Content |
| --- | --- |
| [`blueprints/`](blueprints) | Ready-made server structures as JSON: gaming clan, streamer community, group of friends |
| [`docs/`](docs) | How I work: setup checklist, permissions, Twitch alerts, handover, quote template |
| [`site/`](site) | The landing page, in React. It draws its previews from the blueprints |

The code of the bot is not here.

## Work on the site

Node 22 or newer.

```bash
cd site
npm install
npm run dev     # local preview
npm test        # checks the blueprints and the request text
npm run build
```

Every push to `main` runs the tests and publishes the site on GitHub Pages.

To add a type of server, copy a file in `blueprints/`, follow [the format](blueprints/README.md) and add it to the list in `site/src/plan.ts`.

## Credits

The page was designed with [Taste Skill](https://github.com/Leonxlnx/taste-skill) (MIT). The typefaces are [Big Shoulders Display](https://github.com/xotypeco/big_shoulders) and [IBM Plex](https://github.com/IBM/plex), under the [SIL Open Font License](site/public/fonts/OFL.txt).

Not affiliated with Discord or Twitch.
