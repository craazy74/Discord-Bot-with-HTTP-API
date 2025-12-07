# Discord Bot with HTTP API

[![Node.js CI](https://github.com/elbaronn/discord-bot-api/workflows/Node.js%20CI/badge.svg)](https://github.com/elbaronn/discord-bot-api/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)
[![Discord.js](https://img.shields.io/badge/discord.js-v14-blue)](https://discord.js.org)

Ein Discord Bot mit REST API zum Verwalten von Rollen über HTTP-Anfragen. Perfekt für Server-Integrationen, Webpanels oder automatisierte Systeme.

## ✨ Features

- 🤖 **Discord Bot** mit discord.js v14
- 🌐 **REST API** mit Express
- 🔐 **API-Key Authentifizierung**
- 🛡️ **Rate Limiting** (30 req/min)
- ✅ **Input Validierung** 
- 🎭 **Rollen Management** - Hinzufügen/Entfernen/Abfragen
- 👤 **User Info** - Benutzer-Details abrufen
- 📋 **Rollen-Liste** - Alle Server-Rollen anzeigen
- 🔒 **Security Headers** - XSS, CSRF, Clickjacking Schutz
- 📝 **Logging** - Sanitized request logs

## 📋 Voraussetzungen

- Node.js >= 18.0.0
- npm >= 8.0.0
- Discord Bot Token
- Discord Server (Guild)

## 🚀 Installation

### 1. Repository klonen

```bash
git clone https://github.com/elbaronn/discord-bot-api.git
cd discord-bot-api
```

### 2. Dependencies installieren

```bash
npm install
```

### 2. Discord Bot erstellen

1. Gehe zu https://discord.com/developers/applications
2. Klicke auf "New Application"
3. Gehe zu "Bot" und klicke "Add Bot"
4. Kopiere den Bot Token
5. Aktiviere unter "Privileged Gateway Intents":
   - ✅ SERVER MEMBERS INTENT
   - ✅ PRESENCE INTENT (optional)

### 3. Bot einladen

Erstelle einen Invite-Link mit folgenden Permissions:
- Manage Roles
- View Channels
- Read Messages

URL Generator in Discord Developer Portal: OAuth2 > URL Generator
- Scopes: `bot`
- Bot Permissions: `Manage Roles`, `View Channels`

### 4. Konfiguration

Kopiere `.env.example` zu `.env` und fülle die Werte aus:

```bash
cp .env.example .env
```

```env
DISCORD_TOKEN=dein_bot_token_hier
GUILD_ID=deine_server_id_hier
PORT=3000
API_KEY=dein_geheimer_api_key
```

**Guild ID finden:**
- Discord: Rechtsklick auf deinen Server > "Server-ID kopieren"
- (Developer Mode muss aktiviert sein: Einstellungen > Erweitert > Entwicklermodus)

### 5. Bot starten

```bash
npm start
```

## 📚 API Dokumentation

Alle Anfragen benötigen den Header: `X-API-Key: dein_api_key`

### Health Check

```bash
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "bot": "connected",
  "timestamp": "2025-12-07T10:00:00.000Z"
}
```

### Alle Rollen abrufen

```bash
GET /roles
```

**Response:**
```json
{
  "success": true,
  "roles": [
    {
      "id": "123456789",
      "name": "Admin",
      "color": "#ff0000",
      "position": 5,
      "mentionable": true
    }
  ]
}
```

### Benutzer-Info abrufen

```bash
GET /user/:userId
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "123456789",
    "username": "testuser",
    "displayName": "Test User",
    "avatar": "https://...",
    "joinedAt": "2025-01-01T00:00:00.000Z",
    "roles": ["Member", "Verified"]
  }
}
```

### Benutzer-Rollen abrufen

```bash
GET /user/:userId/roles
```

**Response:**
```json
{
  "success": true,
  "userId": "123456789",
  "roles": [
    {
      "id": "987654321",
      "name": "Member",
      "color": "#00ff00",
      "position": 1
    }
  ]
}
```

### Rolle hinzufügen

```bash
POST /user/:userId/roles
Content-Type: application/json

{
  "roleId": "987654321"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Role Member added to user"
}
```

### Rolle entfernen

```bash
DELETE /user/:userId/roles/:roleId
```

**Response:**
```json
{
  "success": true,
  "message": "Role Member removed from user"
}
```

## Beispiele mit curl

### Benutzer-Rollen abfragen

```bash
curl -H "X-API-Key: dein_api_key" \
  http://localhost:3000/user/123456789/roles
```

### Rolle hinzufügen

```bash
curl -X POST \
  -H "X-API-Key: dein_api_key" \
  -H "Content-Type: application/json" \
  -d '{"roleId": "987654321"}' \
  http://localhost:3000/user/123456789/roles
```

### Rolle entfernen

```bash
curl -X DELETE \
  -H "X-API-Key: dein_api_key" \
  http://localhost:3000/user/123456789/roles/987654321
```

## Beispiele mit PowerShell

### Benutzer-Rollen abfragen

```powershell
$headers = @{ "X-API-Key" = "dein_api_key" }
Invoke-RestMethod -Uri "http://localhost:3000/user/123456789/roles" -Headers $headers
```

### Rolle hinzufügen

```powershell
$headers = @{ 
    "X-API-Key" = "dein_api_key"
    "Content-Type" = "application/json"
}
$body = @{ roleId = "987654321" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/user/123456789/roles" -Headers $headers -Body $body
```

## 🔒 Sicherheit

Dieses Projekt implementiert umfassende Sicherheitsmaßnahmen:

- ✅ API-Key Authentifizierung
- ✅ Rate Limiting (30 req/min)
- ✅ Input Validierung (Discord Snowflakes)
- ✅ Body Size Limit (10KB)
- ✅ Security Headers (XSS, Clickjacking, etc.)
- ✅ Localhost-only Binding
- ✅ Sichere Error Messages

Siehe [SECURITY.md](SECURITY.md) für Details.

## 🤝 Contributing

Contributions sind willkommen! Bitte lies [CONTRIBUTING.md](CONTRIBUTING.md) für Details.

1. Fork das Projekt
2. Erstelle einen Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit deine Änderungen (`git commit -m 'Add: AmazingFeature'`)
4. Push zum Branch (`git push origin feature/AmazingFeature`)
5. Öffne einen Pull Request

## 📄 Lizenz

Dieses Projekt ist unter der MIT Lizenz lizenziert - siehe [LICENSE](LICENSE) für Details.

## ⚠️ Disclaimer

- Bot benötigt "Manage Roles" Permission
- Bot kann nur Rollen unter seiner eigenen Rolle verwalten
- Nicht für Production ohne HTTPS Reverse Proxy verwenden
- API-Key sicher aufbewahren!

## 🐛 Issues

Bugs oder Feature-Requests? [Erstelle ein Issue](https://github.com/elbaronn/discord-bot-api/issues)

## 📞 Support

- 📖 [Dokumentation](https://github.com/elbaronn/discord-bot-api/wiki)
- 💬 [Discord.js Guide](https://discordjs.guide)
- 🔧 [Discord Developer Portal](https://discord.com/developers/applications)

---

Made with ❤️ using Discord.js and Express
