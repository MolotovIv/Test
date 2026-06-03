import React from "react";
import { Navigate } from "react-router-dom";
import { useKeycloak } from "../contexts//KeycloakContext";

const ProtectedPage: React.FC = () => {
  const { authenticated, hasRole, loading, login } = useKeycloak();
  const requiredRole = "app-user";

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>Loading...</div>
    );
  }

  if (!authenticated) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <h2>Access Denied</h2>
        <p>Please login to access this page</p>
        <button
          onClick={login}
          style={{
            padding: "0.5rem 1rem",
            backgroundColor: "#3498db",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginTop: "1rem",
          }}
        >
          Login
        </button>
      </div>
    );
  }

  if (!hasRole(requiredRole)) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <h2>Access Denied</h2>
        <p>
          You don't have the required role: <strong>{requiredRole}</strong>
        </p>
        <p>
          Your roles: {useKeycloak().userProfile?.roles?.join(", ") || "none"}
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "2rem",
        backgroundColor: "#d4edda",
        borderRadius: "8px",
        border: "1px solid #c3e6cb",
      }}
    >
      <h2>Protected Content</h2>
      <p>
        This content is only visible to users with the{" "}
        <strong>{requiredRole}</strong> role.
      </p>
      <p>Congratulations! You have successfully accessed protected content.</p>

      <div style={{ marginTop: "2rem" }}>
        <h3>Super Secret Information</h3>
        <p>This is sensitive data that only authorized users can see.</p>
        <ul>
          <li>Confidential project details</li>
          <li>Internal metrics</li>
          <li>Restricted access documents</li>
        </ul>
      </div>
    </div>
  );
};

export default ProtectedPage;
