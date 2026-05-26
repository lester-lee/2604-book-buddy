import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getMe, returnBook } from "../api";
import { useAuth } from "../AuthContext";

export default function AccountPage() {
  // Grab token, logout function, and auth loading state from context
  const { token, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  // Track user data, page loading state, and which book is being returned
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [returning, setReturning] = useState(null);

  // Fetch the logged in user's data from the API
  function fetchUser() {
    getMe()
      .then(setUserData)
      .finally(() => setLoading(false));
  }

  // Only fetch user once auth is ready and token exists
  useEffect(() => {
    if (authLoading) return;
    if (!token) {
      setLoading(false);
      return;
    }
    fetchUser();
  }, [token, authLoading]);

  // Return a book then refresh user data
  async function handleReturn(reservationId) {
    setReturning(reservationId);
    try {
      await returnBook(reservationId);
      fetchUser();
    } finally {
      setReturning(null);
    }
  }

  // If not logged in, show guest screen with login/signup buttons
  if (!authLoading && !token) {
    return (
      <div className="page guest-wrapper">
        <div className="guest-card">
          <h2>My Account</h2>
          <p>
            You need to be logged in to view your account and reservations. Join
            Book Buddy to start borrowing books from our collection!
          </p>
          <div className="guest-actions">
            <Link to="/login">
              <button className="btn btn-primary">Log In</button>
            </Link>
            <Link to="/register">
              <button className="btn btn-outline">Sign Up</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Show loading spinner while fetching
  if (loading || authLoading)
    return <div className="loading">Loading your account...</div>;

  // Show error if user data never loaded
  if (!userData)
    return (
      <div className="page">
        <p>Error loading account.</p>
      </div>
    );

  // Build initials from first and last name for the avatar
  const initials =
    [userData.firstname?.[0], userData.lastname?.[0]]
      .filter(Boolean)
      .join("")
      .toUpperCase() || "?";

  const reservations = userData.reservations || [];

  return (
    <div className="page">
      <h1 className="page-title">My Account</h1>
      <div className="account-grid">
        {/* Left side: profile card with user info and logout */}
        <div className="profile-card">
          <div className="profile-avatar">{initials}</div>
          <h2 className="profile-name">
            {userData.firstname} {userData.lastname}
          </h2>
          <p className="profile-email">{userData.email}</p>
          <div className="profile-stat">
            <span className="profile-stat-label">Books Reserved</span>
            <span className="profile-stat-value">{reservations.length}</span>
          </div>
          <button
            className="btn btn-outline btn-logout"
            onClick={() => {
              logout();
              navigate("/");
            }}
          >
            Log Out
          </button>
        </div>

        {/* Right side: list of reservations or empty state */}
        <div>
          <div className="section-header">
            <h2 className="section-title">My Reservations</h2>
          </div>
          {reservations.length === 0 ? (
            // No reservations yet, prompt to browse books
            <div className="empty-state">
              <h3>No reservations yet</h3>
              <p>Browse our library and reserve a book to get started.</p>
              <Link to="/books" className="empty-state-link">
                <button className="btn btn-primary">Browse Books</button>
              </Link>
            </div>
          ) : (
            // Map over reservations and show cover, title, author, return button
            <div className="reservation-list">
              {reservations.map((r) => (
                <div key={r.id} className="reservation-item">
                  {r.coverimage ? (
                    <img
                      className="reservation-cover"
                      src={r.coverimage}
                      alt={r.title}
                      // If image fails to load, hide it and show placeholder instead
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextElementSibling.classList.remove(
                          "reservation-cover-placeholder--hidden",
                        );
                      }}
                    />
                  ) : null}
                  <div
                    className={`reservation-cover-placeholder${r.coverimage ? " reservation-cover-placeholder--hidden" : ""}`}
                  >
                    {r.title}
                  </div>
                  <div className="reservation-info">
                    <Link to={`/books/${r.bookid}`}>
                      <div className="reservation-title">{r.title}</div>
                    </Link>
                    <div className="reservation-author">{r.author}</div>
                  </div>
                  {/* Disable button while return is in progress */}
                  <button
                    className="btn btn-danger"
                    disabled={returning === r.id}
                    onClick={() => handleReturn(r.id)}
                  >
                    {returning === r.id ? "Returning..." : "Return"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
