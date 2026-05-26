import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllBooks } from "../api";

export default function BooksPage() {
  // Track all books and loading state
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch all books when the page loads
  useEffect(() => {
    getAllBooks()
      .then(setBooks)
      .finally(() => setLoading(false));
  }, []);

  // Show loading spinner while fetching
  if (loading) return <div className="loading">Loading the library...</div>;

  return (
    <div className="page">
      <h1 className="page-title">Our Library</h1>
      <p className="page-subtitle">
        {books.length} books available — log in to reserve one.
      </p>

      {/* Grid of all books */}
      <div className="book-grid">
        {books.map((book) => (
          // Clicking a card navigates to that book's detail page
          <div
            key={book.id}
            className="book-card"
            onClick={() => navigate(`/books/${book.id}`)}
          >
            {/* Show cover image or placeholder if image fails */}
            {book.coverimage ? (
              <img
                className="book-card-cover"
                src={book.coverimage}
                alt={book.title}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextElementSibling.classList.remove(
                    "book-card-cover-placeholder--hidden",
                  );
                }}
              />
            ) : null}
            <div
              className={`book-card-cover-placeholder${book.coverimage ? " book-card-cover-placeholder--hidden" : ""}`}
            >
              {book.title}
            </div>

            {/* Book title, author, and availability badge */}
            <div className="book-card-body">
              <div className="book-card-title">{book.title}</div>
              <div className="book-card-author">{book.author}</div>
              <span
                className={`badge ${book.available ? "badge-available" : "badge-unavailable"}`}
              >
                {book.available ? "Available" : "Checked Out"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
