export default function Header({ links }) {
  return (
    <header className="topbar">
      <div className="brand-lockup">
        <div className="brand-mark">e</div>
        <div>
          <p className="eyebrow">Marketplace UI</p>
          <h1>UI Design</h1>
        </div>
      </div>

      <nav className="nav-links" aria-label="Primary">
        {links.map((link) => (
          <a href={link.href} key={link.label}>
            {link.label}
          </a>
        ))}
      </nav>

      <button className="ghost-button">Start Free</button>
    </header>
  );
}
