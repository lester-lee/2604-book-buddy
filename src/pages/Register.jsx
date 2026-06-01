import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../context/AuthContext";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

export default function Register() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");

  const { setToken } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstname, lastname, email, password }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "Registration failed.");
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
      <h1 className="page-title">Register</h1>

      {error && <p className="info-text">{error}</p>}

      <form className="form" onSubmit={handleSubmit}>
        <label className="form-label">
          First Name
          <input
            className="form-input"
            type="text"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
          />
        </label>

        <label className="form-label">
          Last Name
          <input
            className="form-input"
            type="text"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
          />
        </label>

        <label className="form-label">
          Email
          <input
            className="form-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="form-label">
          Password
          <input
            className="form-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button className="button form__button" type="submit">
          Register
        </button>
      </form>

      <p className="info-text">
        Already have an account?{" "}
        <Link className="text-link" to="/login">
          Log In
        </Link>
      </p>
    </main>
  );
}
