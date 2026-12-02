import { Link } from "react-router-dom";
import { FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Header() {
    const [darkMode, setDarkMode] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add("dark");
            document.body.classList.remove("light");
        } else {
            document.body.classList.add("light");
            document.body.classList.remove("dark");
        }
    }, [darkMode]);

    return (
        <header className="header">
            <Link to="/" className="logo-link" aria-label="Go to home page">
                <div className="logo-container">
                    <img
                        src={`${import.meta.env.BASE_URL}image/Hooprix_Logo.jpg`}
                        alt="Hooprix Technologies Logo"
                        className="logo"
                    />
                    <h3>Hooprix Technologies</h3>
                </div>
            </Link>

            <nav className={menuOpen ? "open" : ""}>
                <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
                <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
                <Link to="/careers" onClick={() => setMenuOpen(false)}>Careers</Link>
                <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            </nav>

            <div className="header-actions">
                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>

                <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
                    {darkMode ? <FaSun /> : <FaMoon />}
                </button>
            </div>
        </header>
    );
}
