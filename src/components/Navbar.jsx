import { NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { token, logout } = useAuth();

  return (
    <nav className="navbar">
      <NavLink className="navbar__brand" to="/" end>
        Book Buddy
      </NavLink>

      <div className="navbar__links">
        <NavLink className="navbar__link" to="/books">
          Books
        </NavLink>

        {token ? (
          <>
            <NavLink className="navbar__link" to="/account">
              Account
            </NavLink>
            <button className="navbar__button" onClick={logout}>
              Log Out
            </button>
          </>
        ) : (
          <>
            <NavLink className="navbar__link" to="/login">
              Log In
            </NavLink>
            <NavLink className="navbar__link" to="/register">
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
