import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router";  

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    const tryLogin = async (formData) => {
        setError(null);

        const email = formData.get("email");
        const password = formData.get("password");
        try {
            await login({ email, password });
            navigate("/");
        } catch (e) {
            setError(e.message);
        }

    };

    return (
        <>
            <h1>Log in to your account</h1>
            <form action={tryLogin}>
                <label>
                    Email
                    <input type="email" name="email" required />
                </label>
                <label>
                    Password
                    <input type="password" name="password" required />
                </label>
                <button>Login</button>
                {error && <p role="alert">{error}</p>}
            </form>

            <p>
                <a onClick={() => navigate("/register")}>No account? Register here.</a>
            </p>
        </>
    
    );


}