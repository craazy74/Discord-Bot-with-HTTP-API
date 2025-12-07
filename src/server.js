const express = require('express');
const config = require('./config');

class APIServer {
    constructor(bot) {
        this.bot = bot;
        this.app = express();
        this.requestCounts = new Map();
        this.setupMiddleware();
        this.setupRoutes();
    }

    setupMiddleware() {
        // Body size limit - prevent JSON bomb attacks
        this.app.use(express.json({ limit: '10kb' }));

        // Disable X-Powered-By header
        this.app.disable('x-powered-by');

        // Security headers
        this.app.use((req, res, next) => {
            res.setHeader('X-Content-Type-Options', 'nosniff');
            res.setHeader('X-Frame-Options', 'DENY');
            res.setHeader('X-XSS-Protection', '1; mode=block');
            res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
            next();
        });

        // Rate limiting - prevent brute force
        this.app.use((req, res, next) => {
            const ip = req.ip || req.connection.remoteAddress;
            const now = Date.now();
            const windowMs = 60000; // 1 minute
            const maxRequests = 30; // 30 requests per minute

            if (!this.requestCounts.has(ip)) {
                this.requestCounts.set(ip, []);
            }

            const requests = this.requestCounts.get(ip).filter(time => now - time < windowMs);
            
            if (requests.length >= maxRequests) {
                return res.status(429).json({ error: 'Too many requests' });
            }

            requests.push(now);
            this.requestCounts.set(ip, requests);
            next();
        });

        // API Key Authentication (except health check)
        this.app.use((req, res, next) => {
            if (req.path === '/health') {
                return next();
            }

            const apiKey = req.headers['x-api-key'];
            
            if (!apiKey || typeof apiKey !== 'string' || apiKey !== config.server.apiKey) {
                return res.status(401).json({ error: 'Unauthorized' });
            }
            
            next();
        });

        // Log requests (sanitized)
        this.app.use((req, res, next) => {
            const sanitizedPath = req.path.replace(/\d{17,19}/g, '[ID]');
            console.log(`${new Date().toISOString()} - ${req.method} ${sanitizedPath}`);
            next();
        });
    }

    // Input validation helper
    validateSnowflake(id) {
        return typeof id === 'string' && /^\d{17,19}$/.test(id);
    }

    setupRoutes() {
        // Health check
        this.app.get('/health', (req, res) => {
            res.json({ 
                status: 'ok', 
                bot: this.bot.ready ? 'connected' : 'disconnected',
                timestamp: new Date().toISOString()
            });
        });

        // Get all available roles
        this.app.get('/roles', async (req, res) => {
            try {
                const roles = await this.bot.getAvailableRoles();
                res.json({ success: true, roles });
            } catch (error) {
                console.error('Error fetching roles:', error);
                res.status(500).json({ error: 'Failed to fetch roles' });
            }
        });

        // Get user roles
        this.app.get('/user/:userId/roles', async (req, res) => {
            try {
                if (!this.validateSnowflake(req.params.userId)) {
                    return res.status(400).json({ error: 'Invalid user ID format' });
                }
                const roles = await this.bot.getUserRoles(req.params.userId);
                res.json({ success: true, userId: req.params.userId, roles });
            } catch (error) {
                console.error('Error fetching user roles:', error);
                res.status(404).json({ error: 'User not found or not accessible' });
            }
        });

        // Get user info
        this.app.get('/user/:userId', async (req, res) => {
            try {
                if (!this.validateSnowflake(req.params.userId)) {
                    return res.status(400).json({ error: 'Invalid user ID format' });
                }
                const userInfo = await this.bot.getUserInfo(req.params.userId);
                res.json({ success: true, user: userInfo });
            } catch (error) {
                console.error('Error fetching user info:', error);
                res.status(404).json({ error: 'User not found or not accessible' });
            }
        });

        // Add role to user
        this.app.post('/user/:userId/roles', async (req, res) => {
            try {
                const { roleId } = req.body;
                
                if (!this.validateSnowflake(req.params.userId)) {
                    return res.status(400).json({ error: 'Invalid user ID format' });
                }
                
                if (!roleId || !this.validateSnowflake(roleId)) {
                    return res.status(400).json({ error: 'Invalid or missing role ID' });
                }

                const result = await this.bot.addRole(req.params.userId, roleId);
                res.json(result);
            } catch (error) {
                console.error('Error adding role:', error);
                res.status(400).json({ error: 'Failed to add role' });
            }
        });

        // Remove role from user
        this.app.delete('/user/:userId/roles/:roleId', async (req, res) => {
            try {
                if (!this.validateSnowflake(req.params.userId)) {
                    return res.status(400).json({ error: 'Invalid user ID format' });
                }
                if (!this.validateSnowflake(req.params.roleId)) {
                    return res.status(400).json({ error: 'Invalid role ID format' });
                }
                const result = await this.bot.removeRole(req.params.userId, req.params.roleId);
                res.json(result);
            } catch (error) {
                console.error('Error removing role:', error);
                res.status(400).json({ error: 'Failed to remove role' });
            }
        });

        // 404 handler
        this.app.use((req, res) => {
            res.status(404).json({ error: 'Endpoint not found' });
        });
    }

    start() {
        // Bind to localhost only - use reverse proxy for external access
        this.app.listen(config.server.port, '127.0.0.1', () => {
            console.log(`✓ API Server running on http://127.0.0.1:${config.server.port}`);
            console.log('⚠ Server bound to localhost only. Use reverse proxy (nginx/Apache) for external access.');
        });
    }
}

module.exports = APIServer;
