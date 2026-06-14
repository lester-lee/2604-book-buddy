import { Routes, Route } from "react-router";
import Layout from "./layout/Layout";
import BooksPage from 

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<BooksPage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetails />} />
      </Route>
    </Routes>
  );
}
