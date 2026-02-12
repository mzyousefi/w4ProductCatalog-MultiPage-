import { Outlet } from "react-router-dom";
import Header from "./Header";

function Layout() {
    return (  <>
        <Header></Header>
        <main className="content_inner">
            <Outlet />
        </main>
    </>);
}

export default Layout;