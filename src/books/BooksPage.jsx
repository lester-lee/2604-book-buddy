import { useState, useEffect } from "react";
import { getBooks } from "../api/books";

import BooksList from "./BooksList";

export default function BooksPage() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const syncBooks = async () => {
      const data = await getBooks();
      setBooks(data);
    };
    syncBooks();
  }, []);

  return (
    <>
      <h1>Catalog</h1>
      <BooksList books={books} />
    </>
  );
}
