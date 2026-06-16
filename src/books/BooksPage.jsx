import { useState, useEffect } from "react";
import { getBooks } from "../api/books";

import BookList from "./BookList";

export default function BooksPage() {
    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState("");
    const [displayBooks, setDisplayBooks] = useState([]);

    const syncBooks = async () => {
        const data = await getBooks();
        setBooks(data);
        setDisplayBooks(data);
    };

    useEffect(() => {
        syncBooks();
    }, []);

    function handleSearch() {
        const results = books.filter((book) => 
            book.title.toLowerCase().includes(search.toLowerCase())
    );

        setDisplayBooks(results);
    }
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