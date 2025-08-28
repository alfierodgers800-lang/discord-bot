Discord Bot (Slash Commands)

Quick start

1. Install Node.js 18+.
2. ii made a file 

DISCORD_TOKEN=MTMyNzY3MDU3MDMyNTc3NDQxOA.GGfw2U.0tWR2EMlASxkOPoaaRkIF4HroU_UBwJmvi9Dbk
CLIENT_ID=your-application-id
# Optional for faster command updates during development
# GUILD_ID=your-guild-id

3. Install deps and run:

npm install
npm run register
npm run dev

Features
- Slash commands only (no prefix): /help, /ping, /embed, /poll, /suggest, /verify, /ticket, /giveaway, /trivia, /arkpop, /vouch, /payment
- SQLite storage for vouches and payments (data.db)
- Verification button assigns a role
- Tickets with create/close/claim
- ARK population via BattleMetrics
- Giveaways and trivia mini-events

Notes
- After adding or editing commands, run npm run register to update slash commands
- For production, omit GUILD_ID to register globally (can take up to 1 hour to propagate)

