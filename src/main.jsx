// Pull in the tool that puts React onto the page
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Pull in our CSS file so the page has styles
import "./index.css";
// Pull in the main App component
import App from "./App.jsx";
// Pull in BrowserRouter so the app can read the URL in the browser
import { BrowserRouter } from "react-router";
// Pull in AuthProvider so the whole app knows if someone is logged in
import { AuthProvider } from "./auth/AuthContext";
// Find the div with id="root" in our HTML and tell React to take over that spot
createRoot(document.getElementById("root")).render(
  <StrictMode>
    URL
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
