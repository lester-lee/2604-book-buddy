import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <header>
      <p>Book Buddy</p>
      <nav>
        <NavLink to="/">Books</NavLink>
        <NavLink to="/register">Register</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>
    </header>
  );
}
