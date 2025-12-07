const { Client, GatewayIntentBits } = require('discord.js');
const config = require('./config');

class DiscordBot {
    constructor() {
        this.client = new Client({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMembers
            ]
        });

        this.guild = null;
        this.ready = false;
    }

    async start() {
        return new Promise((resolve, reject) => {
            this.client.once('ready', async () => {
                console.log(`✓ Discord Bot logged in as ${this.client.user.tag}`);
                
                try {
                    this.guild = await this.client.guilds.fetch(config.discord.guildId);
                    console.log(`✓ Connected to guild: ${this.guild.name}`);
                    this.ready = true;
                    resolve();
                } catch (error) {
                    console.error('Error fetching guild:', error);
                    reject(error);
                }
            });

            this.client.login(config.discord.token).catch(reject);
        });
    }

    // Get user roles
    async getUserRoles(userId) {
        if (!this.ready) throw new Error('Bot not ready');

        const member = await this.guild.members.fetch(userId);
        return member.roles.cache.map(role => ({
            id: role.id,
            name: role.name,
            color: role.hexColor,
            position: role.position
        })).filter(role => role.name !== '@everyone');
    }

    // Add role to user
    async addRole(userId, roleId) {
        if (!this.ready) throw new Error('Bot not ready');

        const member = await this.guild.members.fetch(userId);
        const role = await this.guild.roles.fetch(roleId);
        
        if (!role) throw new Error('Role not found');
        
        await member.roles.add(role);
        return { success: true, message: `Role ${role.name} added to user` };
    }

    // Remove role from user
    async removeRole(userId, roleId) {
        if (!this.ready) throw new Error('Bot not ready');

        const member = await this.guild.members.fetch(userId);
        const role = await this.guild.roles.fetch(roleId);
        
        if (!role) throw new Error('Role not found');
        
        await member.roles.remove(role);
        return { success: true, message: `Role ${role.name} removed from user` };
    }

    // Get user info
    async getUserInfo(userId) {
        if (!this.ready) throw new Error('Bot not ready');

        const member = await this.guild.members.fetch(userId);
        return {
            id: member.user.id,
            username: member.user.username,
            displayName: member.displayName,
            avatar: member.user.displayAvatarURL(),
            joinedAt: member.joinedAt,
            roles: member.roles.cache.map(role => role.name).filter(name => name !== '@everyone')
        };
    }

    // Get all available roles
    async getAvailableRoles() {
        if (!this.ready) throw new Error('Bot not ready');

        const roles = await this.guild.roles.fetch();
        return roles.filter(role => role.name !== '@everyone').map(role => ({
            id: role.id,
            name: role.name,
            color: role.hexColor,
            position: role.position,
            mentionable: role.mentionable
        }));
    }
}

module.exports = DiscordBot;
