import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router";
/*Shows different links based on if user is logged in
or not.
 */
export default function Navbar() {
    const { token, logout } = useAuth();
    
    return (
        <header>
            <Link to="/" className="title">
                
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