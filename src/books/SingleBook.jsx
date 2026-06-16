import { useState, useEffect } from "react";
import { getBook, reserveBook } from "../api/books";
import { useAuth } from "../auth/AuthContext";
import { useNavigate, useParams } from "react-router";


export default function SingleBook() {
    const [book, setBook] = useState(null);
    const { id } = useParams();
    const { token } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const handleReserve = async () => {
        try {
          
          const result = await reserveBook(token, book.id);
          console.log(result);
          navigate("/account");
       }  catch (error) {
          setError(error.message);
       }
    };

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