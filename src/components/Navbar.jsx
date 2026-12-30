
import { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  };

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark fixed-top portfolio-navbar"
      aria-label="Main navigation"
      onKeyDown={handleKeyDown}
    >
      <div className="container">
        <a
          className="navbar-brand fw-bold"
          href="#home"
          onClick={closeMenu}
          aria-label="Endursan Feyisa - Home"
        >
          EF<span className="text-info">.</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          <span className="navbar-toggler-icon" aria-hidden="true"></span>
        </button>

        <div
          id="primary-navigation"
          className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}
        >
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {links.map((link) => (
              <li className="nav-item" key={link.name}>
                <a
                  className="nav-link"
                  href={link.href}
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
