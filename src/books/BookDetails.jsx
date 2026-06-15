import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext";
import { getBook } from "../api/books";
import { reserveBook } from "../api/reservations";
import "../css/BookDetails.css";

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const syncBook = async () => {
      const data = await getBook(id);
      setBook(data);
    };
    syncBook();
  }, [id]);

  const tryReserve = async (bookId) => {
    setError(null);
    try {
      await reserveBook(token, bookId);
      navigate("/account");
    } catch (e) {
      setError(e.message);
    }
  };

  if (!book) return <p>Loading...</p>;

  return (
    <article id="book-details">
      <img src={book.coverimage} alt={book.title}></img>
      <h1>{book.title}</h1>
      <p>by {book.author}</p>
      <p>{book.description}</p>
      {book.available ? (
        <>
          <p>Available</p>
          <button onClick={() => tryReserve(book.id)}>Check Out</button>
          {error && <p role="alert">{error}</p>}
        </>
      ) : (
        <p id="reserved">Book is currently reserved</p>
      )}
    </article>
  );
}
