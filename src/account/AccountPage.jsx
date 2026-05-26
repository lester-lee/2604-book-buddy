import { useState, useEffect } from "react";
import { Link } from "react-router";
// Go up one level with .. to get out of account, then into auth
import { useAuth } from "../auth/AuthContext";
// Go up one level with .. to get out of account, then into api
import { loadUserInfo, returnBook } from "../api/api";
export default function AccountPage() {
  // Grab the token to check if someone is logged in
  const { token } = useAuth();
  // user holds all the account info and reservations once they load
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // Go get the user's info and reservations from the API
  async function getUserData() {
    const data = await loadUserInfo(token);
    setUser(data);
    setLoading(false);
  }
  // When the page loads, fetch the user's data only if they are logged in
  useEffect(() => {
    if (token) {
      getUserData();
    } else {
      // Not logged in — nothing to load
      setLoading(false);
    }
  }, [token]);

  // This runs when the user clicks the Return button on a reservation
  async function clickReturn(reservationId) {
    await returnBook(token, reservationId);
    // Reload the user's info so the returned book disappears from the list
    getUserData();
  }
  if (loading) return <p>Loading...</p>;
  // If not logged in, show links to register or log in instead
  if (!token) {
    return (
      <section>
        <p>You are not logged in.</p>
        <Link to="/register">Register</Link>
        {" | "}
        <Link to="/login">Log In</Link>
      </section>
    );
  }
  return (
    <section>
      <h1>My Account</h1>
      {user && (
        <>
          <p>
            Name: {user.firstname} {user.lastname}
          </p>
          <p>Email: {user.email}</p>
          <h2>My Reservations</h2>
          {user.reservations?.length > 0 ? (
            <ul>
              {user.reservations.map((res) => (
                <li key={res.id}>
                  <p>{res.title}</p>
                  <button onClick={() => clickReturn(res.id)}>Return</button>
                </li>
              ))}
            </ul>
          ) : (
            <p>You have no reservations.</p>
          )}
        </>
      )}
    </section>
  );
}
