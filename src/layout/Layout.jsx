import Navbar from "./Navbar";
import { Outlet } from "react-router";
/*Layout for every page, Outlet is like placeholder 
for Navbar what ever route a user is on, React router will
render it. */
export default function Layout() {
    return (
        <>
            <Navbar />
            <main>
                <Outlet/>
            </main>
        </>
    );
}