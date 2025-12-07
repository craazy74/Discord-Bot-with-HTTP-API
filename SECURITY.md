# Security Guidelines

## Implementierte Sicherheitsmaßnahmen

### ✅ Authentifizierung
- API-Key Validierung für alle Endpoints (außer `/health`)
- Strenge Typ-Prüfung des API Keys

### ✅ Rate Limiting
- Max. 30 Anfragen pro Minute pro IP
- Schutz vor Brute-Force Attacken

### ✅ Input Validierung
- Discord Snowflake IDs werden validiert (17-19 Ziffern)
- Body Size Limit: 10KB (JSON Bomb Schutz)
- Typ-Überprüfung aller Inputs

### ✅ Sichere Error Messages
- Keine Stack Traces an Client
- Generische Error-Messages
- Detaillierte Logs nur Server-seitig

### ✅ Security Headers
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security` für HTTPS
- `X-Powered-By` Header entfernt

### ✅ Network Security
- Server bindet nur an 127.0.0.1 (localhost)
- Externe Zugriffe nur über Reverse Proxy

### ✅ Logging
- IDs werden in Logs anonymisiert
- Keine sensitiven Daten in Logs

## Deployment Best Practices

### 1. Reverse Proxy (HTTPS)
```nginx
server {
    listen 443 ssl;
    server_name api.example.com;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 2. Environment Variables
- NIEMALS `.env` in Git committen
- API_KEY mindestens 32 Zeichen, kryptographisch zufällig
- Regelmäßiger Key-Rotation

### 3. Firewall
```bash
# Nur Reverse Proxy darf auf Port 3000 zugreifen
ufw allow from 127.0.0.1 to any port 3000
ufw deny 3000
```

### 4. Bot Permissions
- Nur notwendige Intents aktivieren
- Bot-Rolle mit minimalen Rechten
- Keine Administrator-Rechte vergeben

### 5. Monitoring
- Logs auf verdächtige Aktivitäten überwachen
- Rate-Limit-Verstöße tracken
- Failed Auth-Attempts loggen

## API-Key Generierung

### Sicheren API-Key erstellen:
```powershell
# PowerShell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
```

```bash
# Linux/Mac
openssl rand -base64 32
```

## Bekannte Limitierungen

1. **Rate Limiting**: In-Memory (geht bei Restart verloren)
   - Für Production: Redis verwenden

2. **Keine Request-Signatur**: 
   - Optional: HMAC-Signatur für zusätzliche Sicherheit

3. **Keine IP Whitelist**:
   - Bei Bedarf auf Firewall-Ebene implementieren

## Incident Response

Bei Verdacht auf Kompromittierung:
1. Sofort API_KEY rotieren
2. Bot Token erneuern
3. Logs auf ungewöhnliche Aktivitäten prüfen
4. Betroffene User/Rollen prüfen
5. Firewall-Regeln verschärfen
