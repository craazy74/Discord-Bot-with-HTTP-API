const DiscordBot = require('./bot');
const APIServer = require('./server');

async function main() {
    console.log('Starting Discord Bot with API...\n');

    // Initialize Discord Bot
    const bot = new DiscordBot();
    
    try {
        await bot.start();
    } catch (error) {
        console.error('Failed to start Discord bot:', error);
        process.exit(1);
    }

    // Start API Server
    const server = new APIServer(bot);
    server.start();

    console.log('\n✓ All systems ready!');
    console.log('\nAPI Endpoints:');
    console.log('  GET  /health                      - Health check');
    console.log('  GET  /roles                       - Get all available roles');
    console.log('  GET  /user/:userId                - Get user info');
    console.log('  GET  /user/:userId/roles          - Get user roles');
    console.log('  POST /user/:userId/roles          - Add role to user (body: {roleId})');
    console.log('  DELETE /user/:userId/roles/:roleId - Remove role from user');
}

main().catch(console.error);
