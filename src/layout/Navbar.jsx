import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router";

export default function Navbar() {
    const { token, logout } = useAuth();
    
    return (
        <header>
            <Link to="/" className="title">
                <img src="/books.png" alt="Book Buddy" />
                <span>Book Buddy</span>
            </Link>
            <nav>
                <Link to="/">Books</Link>
                {token ? (
                    <>
                        <Link to="/account">Account</Link>
                        <button onClick={logout}>Log Out</button>
                    </>
                  ) : (
                    <>
                        <Link to="/login">Login</Link>
                    </>
                )}
            </nav>
        </header>
    );
}