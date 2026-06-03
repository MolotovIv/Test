import Keycloak from 'keycloak-js';

const keycloakConfig = {
  url: import.meta.env.VITE_KEYCLOAK_URL,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
};

const keycloak = new Keycloak(keycloakConfig);

// Token auto-refresh setup
let refreshInterval: number | undefined;

const setupTokenRefresh = () => {
  if (refreshInterval) {
    clearInterval(refreshInterval);
  }
  
  // Обновляем токен за 60 секунд до истечения
  refreshInterval = setInterval(async () => {
    try {
      const refreshed = await keycloak.updateToken(60);
      if (refreshed) {
        console.log('Token refreshed successfully');
      }
    } catch (error) {
      console.error('Failed to refresh token', error);
      // Если не удалось обновить, пробуем перелогин
      if (keycloak.authenticated) {
        keycloak.login();
      }
    }
  }, 30000); // Проверяем каждые 30 секунд
};

export const initKeycloak = async () => {
  try {
    const authenticated = await keycloak.init({
      onLoad: 'check-sso',
      pkceMethod: 'S256',
    });
    
    if (authenticated) {
      setupTokenRefresh();
    }
    
    return { keycloak, authenticated };
  } catch (error) {
    console.error('Keycloak initialization error:', error);
    return { keycloak, authenticated: false };
  }
};

export const getParsedToken = () => {
  if (!keycloak.tokenParsed) return null;
  
  return {
    name: keycloak.tokenParsed.name || keycloak.tokenParsed.preferred_username,
    email: keycloak.tokenParsed.email,
    roles: keycloak.realmAccess?.roles || [],
    sub: keycloak.tokenParsed.sub,
  };
};

export const hasRealmRole = (role: string): boolean => {
  return keycloak.realmAccess?.roles?.includes(role) || false;
};

export const logout = () => {
  if (refreshInterval) {
    clearInterval(refreshInterval);
  }
  keycloak.logout();
};

export default keycloak;