import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { getBook } from "../api/books";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const syncBook = async () => {
      const data = await getBook(id);
      setBook(data);
    };
    syncBook();
  }, [id]);

  if (!book) return <p>Loading...</p>;

  return (
    <article>
      <img src={book.coverimage}></img>
      <h1>{book.title}</h1>
      <p>by {book.author}</p>
      <p>{book.description}</p>
      {book.available && <p>Available</p>}
    </article>
  );
}
