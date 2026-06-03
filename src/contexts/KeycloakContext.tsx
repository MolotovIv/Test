import React, { createContext, useContext, useEffect, useState } from "react";
import {
  initKeycloak,
  getParsedToken,
  logout,
  hasRealmRole,
} from "../services/keycloak";
import Keycloak from "keycloak-js";

interface KeycloakContextType {
  keycloak: Keycloak | null;
  authenticated: boolean;
  loading: boolean;
  userProfile: any;
  login: () => void;
  logout: () => void;
  hasRole: (role: string) => boolean;
}

const KeycloakContext = createContext<KeycloakContextType>({
  keycloak: null,
  authenticated: false,
  loading: true,
  userProfile: null,
  login: () => {},
  logout: () => {},
  hasRole: () => false,
});

export const useKeycloak = () => useContext(KeycloakContext);

export const KeycloakProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [keycloak, setKeycloak] = useState<Keycloak | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const initialize = async () => {
      try {
        const { keycloak: kc, authenticated: auth } = await initKeycloak();
        setKeycloak(kc);
        setAuthenticated(auth);

        if (auth) {
          const profile = getParsedToken();
          setUserProfile(profile);
        }
      } catch (error) {
        console.error("Failed to initialize Keycloak:", error);
      } finally {
        setLoading(false);
      }
    };

    initialize();
  }, []);

  const login = () => {
    keycloak?.login();
  };

  const handleLogout = () => {
    logout();
  };

  const hasRole = (role: string): boolean => {
    return hasRealmRole(role);
  };

  return (
    <KeycloakContext.Provider
      value={{
        keycloak,
        authenticated,
        loading,
        userProfile,
        login,
        logout: handleLogout,
        hasRole,
      }}
    >
      {children}
    </KeycloakContext.Provider>
  );
};
