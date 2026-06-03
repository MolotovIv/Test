import React from "react";
import { useKeycloak } from "../contexts/KeycloakContext";

const Profile: React.FC = () => {
  const { authenticated, userProfile, keycloak } = useKeycloak();

  if (!authenticated) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <h2>Not authenticated</h2>
        <p>Please login to see your profile</p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "2rem",
        backgroundColor: "#f8f9fa",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <h2>User Profile</h2>

      <div style={{ marginTop: "1rem" }}>
        <p>
          <strong>Name:</strong> {userProfile?.name || "N/A"}
        </p>
        <p>
          <strong>Email:</strong> {userProfile?.email || "N/A"}
        </p>
        <p>
          <strong>Subject ID:</strong> {userProfile?.sub || "N/A"}
        </p>

        <div>
          <strong>Realm Roles:</strong>
          <ul style={{ marginTop: "0.5rem" }}>
            {userProfile?.roles?.map((role: string, index: number) => (
              <li key={index}>{role}</li>
            ))}
          </ul>
        </div>

        <div style={{ marginTop: "1rem" }}>
          <details>
            <summary>Raw Token Info</summary>
            <pre
              style={{
                backgroundColor: "#e9ecef",
                padding: "1rem",
                borderRadius: "4px",
                overflow: "auto",
                fontSize: "0.8rem",
              }}
            >
              {JSON.stringify(keycloak?.tokenParsed, null, 2)}
            </pre>
          </details>
        </div>
      </div>
    </div>
  );
};

export default Profile;
