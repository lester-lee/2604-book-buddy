import { Link } from "react-router";
import "../css/BooksList.css";

export default function BooksList({ books }) {
  return (
    <ul id="books-list">
      {books.map((book) => (
        <BookListItem key={book.id} book={book} />
      ))}
    </ul>
  );
}

function BookListItem({ book }) {
  return (
    <li>
      <figure>
        <img src={book.coverimage} alt={`Cover image of ${book.title}`} />
      </figure>
      <div>
        <h2>
          <Link to={"/books/" + book.id}>{book.title}</Link>
        </h2>
        <h3>by {book.author}</h3>
      </div>
    </li>
  );
}
