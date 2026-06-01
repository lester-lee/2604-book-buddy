import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../context/AuthContext";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

export default function Login() {
  const [error, setError] = useState("");

  const { setToken } = useAuth();
  const navigate = useNavigate();

  async function loginAction(formData) {
    setError("");
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const response = await fetch(`${API}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "Login failed.");
        return;
      }

      setToken(result.token);
      navigate("/account");
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <main className="page">
      <h1 className="page-title">Log In</h1>

      {error && <p className="info-text">{error}</p>}

      <form className="form" action={loginAction}>
        <label className="form-label">
          Email
          <input className="form-input" type="email" name="email" />
        </label>

        <label className="form-label">
          Password
          <input className="form-input" type="password" name="password" />
        </label>

        <button className="button form__button" type="submit">
          Log In
        </button>
      </form>

      <p className="info-text">
        Don't have an account?{" "}
        <Link className="text-link" to="/register">
          Register
        </Link>
      </p>
    </main>
  );
}
