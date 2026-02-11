require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');

// Create a new client instance
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ]
});

// Command collection
client.commands = new Collection();

// Simple ping command handler
client.on('messageCreate', async (message) => {
    // Ignore messages from bots
    if (message.author.bot) return;

    // Handle !ping command
    if (message.content === '!ping') {
        const sent = await message.reply('Pinging...');
        const timeDiff = sent.createdTimestamp - message.createdTimestamp;
        sent.edit(`Pong! Latency: ${timeDiff}ms. API Latency: ${Math.round(client.ws.ping)}ms`);
    }

    // Handle !hello command
    if (message.content === '!hello') {
        message.reply(`Hello, ${message.author.username}! 👋`);
    }

    // Handle !help command
    if (message.content === '!help') {
        message.reply(
            '**Available Commands:**\n' +
            '`!ping` - Check bot latency\n' +
            '`!hello` - Get a friendly greeting\n' +
            '`!help` - Show this help message'
        );
    }
});

// When the client is ready
client.once('ready', () => {
    console.log(`✅ Logged in as ${client.user.tag}`);
    console.log(`📊 Serving ${client.guilds.cache.size} guild(s)`);
    console.log('🤖 Bot is ready!');
});

// Error handling
client.on('error', error => {
    console.error('Discord client error:', error);
});

process.on('unhandledRejection', error => {
    console.error('Unhandled promise rejection:', error);
});

// Login to Discord
if (!process.env.DISCORD_TOKEN) {
    console.error('❌ Error: DISCORD_TOKEN not found in environment variables');
    console.error('Please create a .env file with your bot token');
    process.exit(1);
}

client.login(process.env.DISCORD_TOKEN)
    .catch(error => {
        console.error('❌ Failed to login:', error);
        process.exit(1);
    });
