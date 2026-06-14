import { Routes, Route } from "react-router";

import Layout from "./layout/Layout";
import BooksPage from "./books/BooksPage";
import BookDetails from "./books/BookDetails";
import Register from "./auth/Register";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<BooksPage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/register" element={<Register />} />
      </Route>
    </Routes>
  );
}
