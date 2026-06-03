# Keycloak React SPA

React SPA with Keycloak authentication using Authorization Code Flow + PKCE.

## Prerequisites

- Node.js 18+
- Keycloak server running (default: http://localhost:8080)
- Keycloak realm and client configured

## Keycloak Configuration

1. Create a realm (e.g., `myrealm`)
2. Create a client with:
   - Client ID: `myapp`
   - Client Protocol: `openid-connect`
   - Access Type: `public`
   - Standard Flow Enabled: `true`
   - Valid Redirect URIs: `http://localhost:3000/*`
   - Web Origins: `http://localhost:3000`
3. Create a realm role `app-user`
4. Assign `app-user` role to test users

## Installation & Setup

```bash
# Clone and enter directory
cd keycloak-spa

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your Keycloak settings
# VITE_KEYCLOAK_URL=http://localhost:8080
# VITE_KEYCLOAK_REALM=myrealm
# VITE_KEYCLOAK_CLIENT_ID=myapp

# Start development server
npm run dev
```
