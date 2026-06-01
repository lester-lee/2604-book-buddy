import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

export default function Account() {
  const { token, user } = useAuth();

  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    async function fetchReservations() {
      try {
        const response = await fetch(`${API}/reservations`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const result = await response.json();
        setReservations(result.reservations);
      } catch {
        setError("Could not load reservations.");
      } finally {
        setLoading(false);
      }
    }

    fetchReservations();
  }, [token]);

  async function handleReturn(reservationId) {
    try {
      const response = await fetch(`${API}/reservations/${reservationId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        setError("Could not return book.");
        return;
      }

      setReservations(reservations.filter((r) => r.id !== reservationId));
    } catch {
      setError("Something went wrong.");
    }
  }

  if (loading) return <p className="info-text">Loading...</p>;

  if (!token) {
    return (
      <main className="page">
        <h1 className="page-title">Account</h1>
        <p className="info-text">You need to be logged in to view this page.</p>
        <Link className="text-link" to="/login">
          Log in
        </Link>
        <Link className="text-link" to="/register">
          Register
        </Link>
      </main>
    );
  }

  return (
    <main className="page">
      <h1 className="page-title">Account</h1>

      {user && (
        <section className="account-section">
          <h2 className="account-section__title">
            {user.firstname} {user.lastname}
          </h2>
          <p className="info-text">{user.email}</p>
        </section>
      )}

      <section className="account-section">
        <h2 className="account-section__title">My Reservations</h2>

        {error && <p className="info-text">{error}</p>}

        {reservations.length === 0 ? (
          <p className="info-text">You have no reservations.</p>
        ) : (
          <ul className="reservation-list">
            {reservations.map((reservation) => (
              <li className="reservation-item" key={reservation.id}>
                <img
                  className="reservation-item__image"
                  src={reservation.book.coverimage}
                  alt={reservation.book.title}
                />
                <p className="info-text">{reservation.book.title}</p>
                <p className="info-text">{reservation.book.author}</p>
                <button
                  className="button"
                  onClick={() => handleReturn(reservation.id)}
                >
                  Return
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
