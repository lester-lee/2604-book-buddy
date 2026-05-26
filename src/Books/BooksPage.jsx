import { useState, useEffect } from "react";
import { Link } from "react-router";
import { loadAllBooks } from "../api/api";
export default function BooksPage() {
  // books starts as an empty list then we fill it in after the API responds
  const [books, setBooks] = useState([]);
  // loading is true while we wait for the books to come back from the API
  const [loading, setLoading] = useState(true);
  // useEffect runs this once when the page first loads
  useEffect(() => {
    // Go get all the books from the API
    async function getBooks() {
      const data = await loadAllBooks();
      // Save the books so we can show them on screen
      setBooks(data);
      // We are done loading
      setLoading(false);
    }
    getBooks();
  }, []);
  // While waiting for the books, show a loading message
  if (loading) return <p>Loading...</p>;
  return (
    <section>
      <h1>All Books</h1>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/books/${book.id}`}>
              <img src={book.coverimage} alt={book.title} />
              <p>{book.title}</p>
              <p>{book.author}</p>
              <p>{book.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
