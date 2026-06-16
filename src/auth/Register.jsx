import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router";
/*Receive register data from authContext, errors in STATE
Retrieve email and password. Path to books page if registration
succeeds. */
export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const tryRegister = async (formData) => {
    setError(null);
    const email = formData.get("email");
    const password = formData.get("password");
    try {
      await register({ email, password });
      navigate("/books");
    } catch (e) {
      setError(e.message);
    }
  };
  /*Render the registration form
  Associate registration with login page */
  return (
    <>
        <h1>Register for an account</h1>
        <form action={tryRegister}>
            <label>
                Email
                <input type="email" name="email" required />
            </label>
            <label>
                Password
                <input type="password" name="password" required />
            </label>
            <button>Register</button>
            {error && <p role="alert">{error}</p>}
        </form>
        <a onClick={() => navigate("/login")}>
            Have an account? Log in here.
        </a>
    </>
  );
}