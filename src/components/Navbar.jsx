import { NavLink } from "react-router-dom";

const links = [
    { path: "/", label: "Home" },
    { path: "/pantry", label: "Pantry" },
    { path: "/recipes", label: "Recipes" },
    { path: "/savedrecipes", label: "Saved Recipes" },
];

function Navbar() {
    return (
        <nav className="navbar px-3 sticky-top">
            <ul className="nav nav-pills flex-grow-1 justify-content-center">
                {links.map((link) => (
                    <li className="nav-item" key={link.path}>
                        <NavLink
                            to={link.path}
                            end={link.path === "/"}
                            className="nav-link rounded-pill"
                        >
                            {link.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Navbar;