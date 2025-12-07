require('dotenv').config();

module.exports = {
    discord: {
        token: process.env.DISCORD_TOKEN,
        guildId: process.env.GUILD_ID
    },
    server: {
        port: process.env.PORT || 3000,
        apiKey: process.env.API_KEY
    }
};
