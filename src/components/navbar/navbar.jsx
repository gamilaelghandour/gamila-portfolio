import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        GAMILA EL GHANDOUR
      </div>

      <ul className="nav-links">
        <li>Archive</li>
        <li>Work</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}