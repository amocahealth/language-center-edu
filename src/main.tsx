import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { FirestoreErrorBoundary } from "./components/FirestoreErrorBoundary";
import { AuthAndCloudProvider } from "./contexts/AuthAndCloudContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FirestoreErrorBoundary>
      <AuthAndCloudProvider>
        <App />
      </AuthAndCloudProvider>
    </FirestoreErrorBoundary>
  </StrictMode>
);
