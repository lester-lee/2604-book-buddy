import { createContext, useState, useContext } from "react";
const API = import.meta.env.VITE_API;

const AuthContext = createContext();
/*Provider component, stored users data who are logged in
registration function created, receive user data and send 
request for registration. */
export function AuthProvider({ children }) {
    const [token, setToken] = useState();

    const register = async (credentials) => {
        const response = await fetch(API + "/users/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(credentials),
        });
        const result = await response.json();
        if (!response.ok) {
            throw Error(result.message);
        }
        setToken(result.token);
        
    };
/*login function, store token, get credentials of user and 
send back the request to log in */
    const login = async (credentials) => {
        const response = await fetch(API + "/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(credentials),
        });
        const result = await response.json();
        if (!response.ok) {
            throw Error(result.message);
        }
        setToken(result.token);
        
    };
/*the token is removed(null) causing user to logout
Verification data given a value */
    const logout = () => {
        setToken(null);
        
    };
    const value = { token, register, login, logout };
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>);
    
}
/*Hook for verification approval */
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw Error("useAuth must be used within AuthProvider");
    return context;
}