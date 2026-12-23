# Setup checklist

## Before

- [ ] The request says who the server is for and which extras to set up.
- [ ] Price agreed ([quote template](quote-template.md)).
- [ ] New server or existing one? If it exists, note what must not change.
- [ ] The owner invited me and gave me a role that can manage the server. No passwords.

## On an existing server

- [ ] Write the full list of changes: created, renamed, moved, deleted.
- [ ] Wait for a clear yes before the first change.
- [ ] Don't touch voice channels with people in them.
- [ ] Rename and move instead of deleting: messages stay in the channel.

## Structure

- [ ] Categories by topic, text and voice together, from the [blueprint](../blueprints).
- [ ] Names in the server's language, `emoji┃name` on channels.
- [ ] Rules and welcome are read only.
- [ ] Private categories checked with **View Server As Role** for each role.

## Roles

- [ ] Roles in the right order, bot role above the ones it has to manage.
- [ ] Permissions as in [permissions](permissions.md).
- [ ] The people the owner named have their role. Unclear names: ask, don't guess.

## Bot

- [ ] Halcon invited, `/setup language` first.
- [ ] `/setup roles`, `/setup team`, `/setup log`.
- [ ] `/setup room`, then join the lobby once and leave: the room opens and disappears.
- [ ] `/setup counters`, and `/setup role-counter` for the main role.
- [ ] `/setup show` matches the request.
- [ ] Twitch, if requested: [Twitch alerts](twitch-alerts.md).

## Finish

- [ ] [Handover](handover.md).
