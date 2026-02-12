import { NavLink, Link, useNavigate } from "react-router-dom";
function Header() {
    const linkClass = ({ isActive }) =>
        "nav-link" + (isActive ? " active " : " ");
    return (
        <header>
            <div className="container">
                <div className="nav_bar">
                    <ul className="nav">
                        <li className="nav-item">
                            <NavLink to="/" className={linkClass}>Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/products" className={linkClass}>Products</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
}

export default Header;