import { NavLink } from "react-router";
import { useAuth } from "../auth/AuthContext";
import "../css/Navbar.css";

export default function Navbar() {
  const { token, logout } = useAuth();
  return (
    <header>
      <p id="brand">Book Buddy</p>
      <nav>
        <NavLink to="/">Books</NavLink>
        {token ? (
          <a onClick={() => logout()}>Log out</a>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </nav>
    </header>
  );
}
