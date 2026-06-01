import { useEffect, useState } from "react";
import { Link } from "react-router";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch(`${API}/books`);
        const result = await response.json();
        setBooks(result);
      } catch {
        setError("Could not load books.");
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  if (loading) return <p className="info-text">Loading</p>;
  if (error) return <p className="info-text">{error}</p>;

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="page">
      <h1 className="page-title">Catalog</h1>

      <input
        className="search-input"
        type="text"
        placeholder="Search for a book..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <section className="book-list">
        {filteredBooks.map((book) => (
          <article className="book-card" key={book.id}>
            <img
              className="book-card__image"
              src={book.coverimage}
              alt={book.title}
            />

            <div className="book-card__content">
              <Link className="book-card__link" to={`/books/${book.id}`}>
                <h2 className="book-card__title">{book.title}</h2>
              </Link>
              <p className="book-card__author">{book.author}</p>
              <p className="book-card__description">
                {book.description.slice(0, 150)}...
              </p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
