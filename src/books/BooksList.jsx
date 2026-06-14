import { Link } from "react-router";

export default function BooksList({ books }) {
  return (
    <ul>
      {books.map((book) => (
        <BookListItem key={book.id} book={book} />
      ))}
    </ul>
  );
}

function BookListItem({ book }) {
  return (
    <li>
      <Link to={"/books/" + book.id}>{book.name}</Link>
    </li>
  );
}
