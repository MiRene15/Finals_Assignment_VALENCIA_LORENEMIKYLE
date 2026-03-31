import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import ThemeSwitcher from "./ThemeSwitcher";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Me" },
  { to: "/contact", label: "Contact Me" },
];

export default function Navbar() {
  const { theme } = useTheme();

  return (
    <header className="navbar">
      <div className="brand-block">
        <p className="eyebrow">Finals A1</p>
        <NavLink to="/" className="brand-link">
          Alex Rivera
        </NavLink>
      </div>
      <div className="nav-side">
        <nav aria-label="Primary navigation" className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="theme-panel">
          <span className="theme-label">{`Theme: ${theme}`}</span>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
