import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api";
import { useAuth } from "../AuthContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  // Track all form fields, error message, and loading state
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Update form state as user types
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Submit the form, register, and redirect to account page
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await registerUser(form);
      if (data.token) {
        // Success — save token and redirect
        login(data.token);
        navigate("/account");
      } else {
        // API returned an error message
        setError(data.message || "Registration failed. Try a different email.");
      }
    } catch {
      // Network or unexpected error
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-title">Create account</h1>
        <p className="auth-subtitle">
          Join Book Buddy and start reserving books.
        </p>

        {/* Show error message if registration failed */}
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* First and last name side by side */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="firstname">
                First Name
              </label>
              <input
                id="firstname"
                name="firstname"
                type="text"
                className="form-input"
                placeholder="Jane"
                value={form.firstname}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="lastname">
                Last Name
              </label>
              <input
                id="lastname"
                name="lastname"
                type="text"
                className="form-input"
                placeholder="Doe"
                value={form.lastname}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Email field */}
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password field */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-input"
              placeholder="Choose a strong password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit button, disabled while loading */}
          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {/* Link to login page if already have an account */}
        <div className="auth-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </div>
      </div>
    </div>
  );
}
