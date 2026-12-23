# Twitch alerts

What the client gets: a message when a channel goes live, with title, game, viewers and preview. When the stream ends, the same message shows how long it lasted.

## Steps

1. Create a read-only channel, for example `🔴┃live-now`.
2. In that channel allow the bot: View Channel, Send Messages, Embed Links, and Mention @everyone, @here, and All Roles.
3. Create an empty role, for example `Live Alerts`. The bot's role must be above it.
4. `/setup twitch` with that channel and that role. The bot posts a message with a button that turns alerts on and off.
5. `/twitch add` for each channel, by name or link. Up to 50 per server.
6. `/twitch list` to check.

## Good to know

- Streamers don't have to connect anything. The bot reads public data only.
- The check runs every minute, so the message can arrive a little after the start.
- A break shorter than ten minutes counts as the same stream.
- To test, add a channel that is already live, wait a minute, then `/twitch remove`.
