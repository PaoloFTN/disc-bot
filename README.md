# disc-bot

A simple Discord bot built with Discord.js for tryout purposes.

## Features

- 🏓 Ping/Pong command to check bot latency
- 👋 Hello command for friendly greetings
- ❓ Help command to list available commands

## Prerequisites

- [Node.js](https://nodejs.org/) v16.9.0 or higher
- A Discord bot token (see setup instructions below)

## Setup

### 1. Create a Discord Bot

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name
3. Navigate to the "Bot" section in the left sidebar
4. Click "Add Bot"
5. Under the "Token" section, click "Copy" to copy your bot token
6. Under "Privileged Gateway Intents", enable:
   - Message Content Intent
   - Server Members Intent (optional)

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your bot token:
   ```
   DISCORD_TOKEN=your_actual_bot_token_here
   CLIENT_ID=your_client_id_here
   ```

### 4. Invite Bot to Your Server

1. In the Discord Developer Portal, go to "OAuth2" → "URL Generator"
2. Select the following scopes:
   - `bot`
3. Select the following bot permissions:
   - Read Messages/View Channels
   - Send Messages
   - Read Message History
4. Copy the generated URL and open it in your browser
5. Select your server and authorize the bot

## Running the Bot

### Production Mode

```bash
npm start
```

### Development Mode (with auto-restart)

```bash
npm run dev
```

## Available Commands

- `!ping` - Check bot latency
- `!hello` - Get a friendly greeting
- `!help` - Show available commands

## Project Structure

```
disc-bot/
├── .env.example       # Example environment variables
├── .gitignore         # Git ignore rules
├── index.js           # Main bot file
├── package.json       # Node.js dependencies
└── README.md          # This file
```

## License

ISC