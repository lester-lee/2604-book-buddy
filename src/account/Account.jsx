import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import { returnBook } from "../api/books";
import { Link } from "react-router";
/* Component that will dictate everything that occurs
in the Account page */
export default function Account() {
    /* Store account details in useState and the value of a token
    is used to access data. Async function created to get users info from
    API and line 17-18 is an API call thats sends request back. 
    User verification for the API is added.*/
    const [account, setAccount] = useState(null);
    const { token } = useAuth();
    
    async function getAccount() {
        const response = await fetch(
            `${import.meta.env.VITE_API}/users/me`,
            {
            headers: { Authorization: `Bearer ${token}`, },
            }
    
        );

        const result = await response.json();
        setAccount(result);
    }
    /* useEffect hook for showing data when component is rendering*/
    useEffect(() => {
        if (token) {
            getAccount();
        }
    }, []);
    /* function for book returns API is sent request
    to return specific book chosen. Errors added for
    potential API failure.*/
    async function handleReturn(id) {
        try {
            await returnBook(token, id);
            getAccount()
        }   catch (error) {
            console.error(error);
        }
    }
    /*Conditional rendering determines what the UI 
    will display */
    if (!token) {
        return (
            <>
                <h1>Account</h1>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
            </>
        );
    }
    if (!account) {
        return <p>Loading...</p>;
    }
    /*Final section of reservation list
    Loop through array of reserved books, props 
    are implemented to display contents of each selected 
    book that is reserved */
    return (
        <>  
            <div className="accounts-page">
                <h1>Welcome, to your Account!</h1>
                <p>{account.name}</p>
                <p>{account.email}</p>
                <h2>Your Reserved Books</h2>
                {account.reservations?.map((reservation) => (
                    <li key={reservation.id} className="reserved">
                        <p>{reservation.title}</p>
                        <p>{reservation.author}</p>
                        <p>{reservation.description}</p>
                        <img src={reservation.coverimage} />
                        <button onClick={() => handleReturn(reservation.id)}>Return</button>
                    </li>
                ))}
            </div>
          
        </>
    );
}

