import { Link } from "react-router";
/* Used to show list of all books in catalog
.map used for new/updated array to be returned. */
export default function BookList({ books }) {
  return (
    <ul>
      {books.map((book) => (
      <BookListItem key={book.id} book={book} />
      ))}
    </ul>
  );
}
/* One single book is rendered with specific contents of each book
displayed */
function BookListItem({ book }) {

    return (
        <li className="book-card">
          <img src={book.coverimage} />
          <Link to={`/books/${book.id}`}>
            <h3 className="book-title">{book.title}</h3>
          </Link>
            <p>{book.author}</p>
            <p>{book.description}</p>
        </li>
    );
}