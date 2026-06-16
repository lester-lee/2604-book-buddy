import { useState, useEffect } from "react";
import { getBooks } from "../api/books";

import BookList from "./BookList";
/*Get all books from API. Store all books that are
being displayed into STATE. */
export default function BooksPage() {
    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState("");
    const [displayBooks, setDisplayBooks] = useState([]);

    const syncBooks = async () => {
        const data = await getBooks();
        setBooks(data);
        setDisplayBooks(data);
    };
/* All books appear when component is rendered. */
    useEffect(() => {
        syncBooks();
    }, []);
/* Use the title to filter the books when searched. Update
the book that will be shown. */
    function handleSearch() {
        const results = books.filter((book) => 
            book.title.toLowerCase().includes(search.toLowerCase())
    );

        setDisplayBooks(results);
    }
    /*SHow the filtered outcome of the book that is searched. */
    return (
        <>  
                <h1>Catalog</h1>
            
                <input type="text" placeholder="Search for a book..."
                   value={search} onChange={(e) => setSearch(e.target.value)} />
                <button onClick={handleSearch}>Search</button>
            
                <BookList books={displayBooks} syncBooks={syncBooks} />
            
        </>
    );
}