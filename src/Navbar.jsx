// Link changes the URL without refreshing the whole page
// useNavigate lets us redirect the user from inside a function
import { Link, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext";
export default function Navbar() {
  // Grab the token to check if someone is logged in, and the logout function
  const { token, logoutUser } = useAuth();
  // Set up navigate so we can send the user home after logging out
  const goToPage = useNavigate();
  // This runs when the user clicks Log Out
  function clickLogOut() {
    // Wipe the token
    logoutUser();
    // Send the user back to the home page
    goToPage("/");
  }
  return (
    <nav>
      // Clicking "Book Buddy" always takes you to the home page
      <Link to="/">Book Buddy</Link>
      <Link to="/books">Books</Link>
      // If the user is logged in, show Account and Log Out
      {token ? (
        <>
          <Link to="/account">My Account</Link>
          <button onClick={clickLogOut}>Log Out</button>
        </>
      ) : (
        // If the user is NOT logged in, show Register and Log In
        <>
          <Link to="/register">Register</Link>
          <Link to="/login">Log In</Link>
        </>
      )}
    </nav>
  );
}
