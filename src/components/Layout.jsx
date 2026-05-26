// Outlet is a placeholder and it shows whichever page matches the current URL
import { Outlet } from "react-router";
import Navbar from "./Navbar";
export default function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
