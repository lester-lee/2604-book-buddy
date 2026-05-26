import { createContext, useContext, useState } from "react";
// Pull in the API URL from the .env file
const API = import.meta.env.VITE_API;
// Create a box that holds login info — any component can reach into this box
const AuthContext = createContext();
export function AuthProvider({ children }) {
  // token is null when nobody is logged in, and a string when someone is
  const [token, setToken] = useState(null);
  // This runs when someone fills out the register form and hits submit
  const registerUser = async (info) => {
    const response = await fetch(`${API}/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Send the user's info to the API as JSON
      body: JSON.stringify(info),
    });
    const data = await response.json();
    // If something went wrong, throw an error so we can show it on screen
    if (!response.ok) throw new Error(data.message);
    // Save the token the API gave us — this proves the user is logged in
    setToken(data.token);
  };
  // This runs when someone fills out the login form and hits submit
  const loginUser = async (info) => {
    const response = await fetch(`${API}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(info),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message);
    // Save the token so we know they are now logged in
    setToken(data.token);
  };
  // This runs when the user clicks Log Out — just wipe the token
  const logoutUser = () => setToken(null);
  // Share the token and all three functions with the rest of the app
  return (
    <AuthContext.Provider
      value={{ token, registerUser, loginUser, logoutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
// Any component can call useAuth() to get the token or login/logout functions
export function useAuth() {
  return useContext(AuthContext);
}
