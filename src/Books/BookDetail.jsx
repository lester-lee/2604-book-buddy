import { useState, useEffect } from "react";
import { useParams } from "react-router";
// Go up one level with .. to get out of books, then into auth
import { useAuth } from "../auth/AuthContext";
// Go up one level with .. to get out of books, then into api
import { loadOneBook, reserveBook } from "../api/api";
export default function BookDetail() {
  // Read the id out of the URL and if URL is "/books/5" then id is "5"
  const { id } = useParams();
  const { token } = useAuth();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // When the page loads, go get that specific book from the API
  useEffect(() => {
    async function getBook() {
      const data = await loadOneBook(id);
      setBook(data);
      setLoading(false);
    }
    getBook();
  }, [id]);
  // This runs when the user clicks the Reserve button
  async function clickReserve() {
    setError(null);
    try {
      await reserveBook(token, id);
      // Reload the book so the button updates to show it is now unavailable
      const updated = await loadOneBook(id);
      setBook(updated);
    } catch (err) {
      setError(err.message);
    }
  }
  if (loading) return <p>Loading...</p>;
  if (!book) return <p>Book not found.</p>;
  return (
    <section>
      <img src={book.coverimage} alt={book.title} />
      <h1>{book.title}</h1>
      <p>{book.author}</p>
      <p>{book.description}</p>
      {error && <p role="alert">{error}</p>}
      {token && (
        // Button is grayed out if the book is already taken
        <button onClick={clickReserve} disabled={!book.available}>
          {book.available ? "Reserve" : "Unavailable"}
        </button>
      )}
    </section>
  );
}
