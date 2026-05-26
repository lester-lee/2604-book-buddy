import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

// items in nav bar that are interactable
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav>
      <Link to="/" className="nav-logo">
        📚 Book Buddy
      </Link>
      <ul className="nav-links">
        <li>
          <Link to="/books">Browse</Link>
        </li>
        <li>
          <Link to="/account">Account</Link>
        </li>
        {user ? (
          <li>
            <button className="btn-nav" onClick={handleLogout}>
              Log Out
            </button>
          </li>
        ) : (
          <>
            <li>
              <Link to="/login">Log In</Link>
            </li>
            <li>
              <Link to="/register">
                <button className="btn-nav">Sign Up</button>
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
