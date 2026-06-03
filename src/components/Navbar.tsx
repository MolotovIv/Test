import React from "react";
import { Link } from "react-router-dom";
import { useKeycloak } from "../contexts/KeycloakContext";

const Navbar: React.FC = () => {
  const { authenticated, login, logout, userProfile } = useKeycloak();

  return (
    <nav
      style={{
        backgroundColor: "#2c3e50",
        padding: "1rem",
        color: "white",
        marginBottom: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", gap: "2rem" }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Home
          </Link>
          {authenticated && (
            <Link
              to="/protected"
              style={{ color: "white", textDecoration: "none" }}
            >
              Protected Page
            </Link>
          )}
        </div>

        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          {authenticated && userProfile && (
            <span>Welcome, {userProfile.name || userProfile.email}</span>
          )}

          {!authenticated ? (
            <button
              onClick={login}
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "#3498db",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Login
            </button>
          ) : (
            <button
              onClick={logout}
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "#e74c3c",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
