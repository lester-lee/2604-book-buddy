import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "./Auth/AuthContext";
export default function Login() {
  // Grab the loginUser function from AuthContext
  const { loginUser } = useAuth();
  // Set up navigate so we can send the user to their account after logging in
  const goToPage = useNavigate();
  // error starts empty but if login fails we store the message here
  const [error, setError] = useState(null);
  // This runs when the user hits the Log In button
  async function submitForm(formData) {
    setError(null);
    try {
      await loginUser({
        email: formData.get("email"),
        password: formData.get("password"),
      });
      // It worked so it will send them to their account page
      goToPage("/account");
    } catch (err) {
      // Something went wrong so show us the error on screen
      setError(err.message);
    }
  }

  return (
    <section>
      <h1>Log In</h1>
      <form action={submitForm}>
        <label>
          Email <input type="email" name="email" required />
        </label>
        <label>
          Password <input type="password" name="password" required />
        </label>
        <button>Log In</button>
        {error && <p role="alert">{error}</p>}
      </form>
      <Link to="/register">Need an account? Register here.</Link>
    </section>
  );
}
