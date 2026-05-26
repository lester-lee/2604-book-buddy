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

// Store all routes in one list
const allRoutes = [
  { path: "/", page: <BooksPage /> },
  { path: "/books", page: <BooksPage /> },
  { path: "/books/:id", page: <BookDetail /> },
  { path: "/account", page: <AccountPage /> },
  { path: "/register", page: <Register /> },
  { path: "/login", page: <Login /> },
];

export default function App() {
  return (
    // Routes looks at the URL and figures out which page to show
    <Routes>
      <Route element={<Layout />}>
        {allRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={route.page} />
        ))}
      </Route>
    </Routes>
  );
}
