import { NavLink } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="nav-links">
            <NavLink to="/">Inicio</NavLink>
            <NavLink to="/nosotros">Nosotros</NavLink>
        </nav>
    );
}
