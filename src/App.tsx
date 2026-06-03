import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { KeycloakProvider, useKeycloak } from "./contexts/KeycloakContext";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import ProtectedPage from "./components/ProtectedPage";

const AppContent: React.FC = () => {
  const { loading, keycloak, authenticated } = useKeycloak();

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "1.2rem",
        }}
      >
        Initializing Keycloak...
      </div>
    );
  }

  // Обработка протухшей сессии
  if (keycloak && !authenticated && !loading && !keycloak.isTokenInited) {
    return (
      <div
        style={{
          maxWidth: "500px",
          margin: "2rem auto",
          padding: "2rem",
          backgroundColor: "#f8d7da",
          color: "#721c24",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <h3>Session Expired</h3>
        <p>Your session has expired. Please login again to continue.</p>
        <button
          onClick={() => keycloak.login()}
          style={{
            padding: "0.5rem 1rem",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginTop: "1rem",
          }}
        >
          Login Again
        </button>
      </div>
    );
  }

  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Profile />} />
          <Route path="/protected" element={<ProtectedPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
};

function App() {
  return (
    <KeycloakProvider>
      <AppContent />
    </KeycloakProvider>
  );
}

export default App;
