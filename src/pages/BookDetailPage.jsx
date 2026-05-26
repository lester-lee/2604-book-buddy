import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getBookById, reserveBook } from "../api";
import { useAuth } from "../AuthContext";

export default function BookDetailPage() {
  // Get the book id from the URL, navigation function, and token from context
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  // Track book data, loading, reserving, and success/error messages
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reserving, setReserving] = useState(false);
  const [message, setMessage] = useState(null);

  // Fetch book by id from the API when the page loads
  useEffect(() => {
    getBookById(id)
      .then(setBook)
      .finally(() => setLoading(false));
  }, [id]);

  // Handle reserving a book
  async function handleReserve() {
    setReserving(true);
    setMessage(null);
    try {
      const res = await reserveBook(Number(id));
      if (res.id) {
        // Success — show message and mark book as unavailable
        setMessage({
          type: "success",
          text: "Book reserved! Check your account.",
        });
        setBook((prev) => ({ ...prev, available: false }));
      } else {
        // API returned an error message
        setMessage({
          type: "error",
          text: res.message || "Could not reserve book.",
        });
      }
    } catch {
      // Network or unexpected error
      setMessage({ type: "error", text: "Something went wrong." });
    } finally {
      setReserving(false);
    }
  }

  // Show loading spinner while fetching
  if (loading) return <div className="loading">Loading book...</div>;

  // Show error if book not found
  if (!book || book.name === "error")
    return (
      <div className="page">
        <p>Book not found.</p>
      </div>
    );

  return (
    <div className="page">
      {/* Back button navigates to previous page */}
      <button className="btn-back" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div className="book-detail">
        {/* Left side: book cover image or placeholder if image fails */}
        <div>
          {book.coverimage ? (
            <img
              className="book-detail-cover"
              src={book.coverimage}
              alt={book.title}
              // If image fails, hide it and show the placeholder instead
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextElementSibling.classList.remove(
                  "book-detail-cover-placeholder--hidden",
                );
              }}
            />
          ) : null}
          <div
            className={`book-detail-cover-placeholder${book.coverimage ? " book-detail-cover-placeholder--hidden" : ""}`}
          >
            {book.title}
          </div>
        </div>

        {/* Right side: book info, availability badge, and reserve button */}
        <div>
          <h1 className="book-detail-title">{book.title}</h1>
          <p className="book-detail-author">by {book.author}</p>
          <p className="book-detail-description">{book.description}</p>

          {/* Badge changes color based on availability */}
          <span
            className={`badge book-detail-badge ${book.available ? "badge-available" : "badge-unavailable"}`}
          >
            {book.available ? "Available" : "Currently Checked Out"}
          </span>

          {/* Show success or error message after reserving */}
          {message && (
            <div className={`alert alert-${message.type} alert-reserve`}>
              {message.text}
            </div>
          )}

          <div className="book-detail-reserve">
            {!token ? (
              // Not logged in — prompt to log in
              <p className="book-detail-login-prompt">
                <Link to="/login">Log in</Link> to reserve this book.
              </p>
            ) : (
              // Logged in — show reserve button, disabled if unavailable or already reserving
              <button
                className="btn btn-primary"
                onClick={handleReserve}
                disabled={!book.available || reserving}
              >
                {reserving
                  ? "Reserving..."
                  : book.available
                    ? "Reserve This Book"
                    : "Unavailable"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
