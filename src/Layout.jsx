// Outlet is a placeholder and it shows whichever page matches the current URL
import { Outlet } from "react-router";
import Navbar from "./Navbar";
export default function Layout() {
  return (
    <>
      // Show the Navbar at the top of every single page
      <Navbar />
      <main>
        // Whatever page the user is on gets dropped in here
        <Outlet />
      </main>
    </>
  );
}
