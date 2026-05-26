// Pull in Routes and Route so we can match URLs to pages
import { Routes, Route } from "react-router";
// Pull in the Layout which wraps every page with the Navbar
import Layout from "./components/Layout";
// Pull in each page of the app
import BooksPage from "./books/BooksPage";
import BookDetail from "./books/BookDetail";
import AccountPage from "./account/AccountPage";
import Register from "./auth/Register";
import Login from "./auth/Login";
export default function App() {
  return (
    // Routes looks at the URL and figures out which page to show
    <Routes>
      // This Route wraps everything and it makes the Navbar show on every page
      <Route element={<Layout />}>
        // When URL is "/" show the books list
        <Route path="/" element={<BooksPage />} />
        // When URL is "/books" also show the books list
        <Route path="/books" element={<BooksPage />} />
        // When URL is "/books/5" for example, show details for that one book //
        The :id part grabs whatever number is in the URL
        <Route path="/books/:id" element={<BookDetail />} />
        // When URL is "/account" show the user's profile page
        <Route path="/account" element={<AccountPage />} />
        // When URL is "/register" show the register form
        <Route path="/register" element={<Register />} />
        // When URL is "/login" show the login form
        <Route path="/login" element={<Login />} />
      </Route>
    </Routes>
  );
}
