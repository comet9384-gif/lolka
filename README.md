# Lolka

Lolka is a Discord bot with Shapes.inc integration: it answers in Discord and forwards messages to a Shapes.inc room.

## Features
- Discord slash commands (for example `/ping`)
- Forwarding messages to Shapes.inc with `!shapes <text>`
- Configuration via environment variables

## Setup
```bash
npm install
cp .env.example .env
npm start
```

## Structure
- `src/index.js` - entry point, command registration
- `src/shapes.js` - sending messages to Shapes.inc

## License
MIT
