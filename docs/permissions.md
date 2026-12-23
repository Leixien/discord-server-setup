# Permissions

Rule: start from nothing and add what a role needs. Administrator only for the people who own or run the server.

| Role | Server | In its own team |
| --- | --- | --- |
| Moderator | Administrator | Everything |
| Leader | No extra permissions | Manages channels, assigns ranks, warns, times out, kicks, bans |
| Officer | No extra permissions | Warns, times out, deletes messages, moves people in voice |
| Member | No extra permissions | Sees the private channels |
| Guest | No extra permissions | Doesn't see them |

Leader and Officer act through the bot, so they don't need Kick or Ban on Discord. The bot refuses an action on someone of the same rank or higher.

## Read-only channels

Deny to `@everyone`: Send Messages, Send Messages in Threads, Create Public Threads, Create Private Threads, Create Polls. Then allow the bot what it needs in that channel. Administrators ignore these denials.

## Private categories

Deny View Channel to `@everyone` on the category, allow it to the team role, and keep the channels synced with the category.

## Roles anyone can take

A role given by a button must be empty: no permissions, no access to channels, no rank. Halcon refuses any other role.

## Pinging a role

Keep "Allow anyone to @mention this role" off. In the channel where the bot posts, allow it "Mention @everyone, @here, and All Roles".
