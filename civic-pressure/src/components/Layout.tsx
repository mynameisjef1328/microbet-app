import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/scripts', label: 'Scripts' },
    { path: '/log', label: 'Log' },
    { path: '/dashboard', label: 'Dashboard' },
  ];

  return (
    <div className="app-container">
      <header className="header">
        <Link to="/" className="logo">
          <span className="logo-icon" aria-hidden="true"></span>
          Civic Pressure
        </Link>
        <nav className="nav" role="navigation" aria-label="Main navigation">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              aria-current={location.pathname === item.path ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="main" role="main">
        {children}
      </main>

      <footer className="footer">
        <div className="footer-links">
          <Link to="/about">About</Link>
          <Link to="/privacy">Privacy</Link>
        </div>
        <p className="footer-tagline">
          Turn concern into calm, lawful civic action.
        </p>
      </footer>
    </div>
  );
}
