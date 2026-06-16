import SingleBook from "./books/SingleBook";
import Register from "./auth/Register";
import BooksPage from "./books/BooksPage";
import Login from "./auth/Login";
import Layout from "./layout/Layout";
import Account from "./account/Account";
import { Routes, Route } from "react-router";



export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<BooksPage />} />
        <Route path="books/:id" element={<SingleBook />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        <Route path="account" element={<Account />} />
        <Route path="books" element={<BooksPage />} />
      </Route>
    </Routes>
  )
} 
