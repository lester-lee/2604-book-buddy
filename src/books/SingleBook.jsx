import { useState, useEffect } from "react";
import { getBook, reserveBook } from "../api/books";
import { useAuth } from "../auth/AuthContext";
import { useNavigate, useParams } from "react-router";

/*Get specific book function. AuthContext token received.
Once book is reserved it will appear in accounts page. */
export default function SingleBook() {
    const [book, setBook] = useState(null);
    const { id } = useParams();
    const { token } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const handleReserve = async () => {
        try {
          await reserveBook(token, book.id);
          
          navigate("/account");
       }  catch (error) {
          setError(error.message);
       }
    };
/*Retrieve book that was chosen and update the STATE 
with the contents of the book. */
    useEffect(() => {
        const syncBook = async () => {
        const data = await getBook(id);
        setBook(data);
}
    syncBook();
    }, [id]);

    if (!book) {
        return <p>Loading...</p>
    }
    /* Book contents that will be displayed on UI*/
    return (
        <>
            {error && <p>{error}</p>}
            <h1>{book?.title}</h1>
            <p>{book?.author}</p>
            <p>{book?.description}</p>
            {token && ( <button onClick={handleReserve}
            disabled={book.reserved}>Reserve</button> )}
        </>
    );
}