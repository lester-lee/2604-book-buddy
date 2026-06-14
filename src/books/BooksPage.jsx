import { useState, useEffect } from "react";
import { getBooks } from "../api/books";

import BooksList from "./BooksList";

export default function BooksPage() {
  const [books, setBooks] = useState([]);

  const syncBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  useEffect(() => {
    syncBooks();
  }, []);

  return (
    <>
      <h1>Books</h1>
      <BooksList books={books} />
    </>
  );
}
