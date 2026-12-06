import { useState } from 'react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Classes', href: '#classes' },
  { label: 'Membership', href: '#membership' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ settings }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <nav className="nav-inner" aria-label="Main">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>
          {settings.logo?.url ? <img src={settings.logo.url} alt={settings.studioName} /> : settings.studioName}
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <ul id="nav-menu" className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            </li>
          ))}
          <li>
            <a className="pill pill-pink" href="#membership" onClick={() => setOpen(false)}>Book a class</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
