export default function Footer({ settings }) {
  const hasContact = settings.email || settings.phone || settings.address || settings.instagramUrl;

  return (
    <footer id="contact" className="footer">
      <div className="footer-grid">
        <div>
          <p className="wordmark">
            {settings.logo?.url ? <img src={settings.logo.url} alt={settings.studioName} /> : settings.studioName}
          </p>
          <p className="footer-about">{settings.footerDescription}</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#classes">Classes</a></li>
            <li><a href="#membership">Membership</a></li>
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          {hasContact ? (
            <ul>
              {settings.email && <li><a href={`mailto:${settings.email}`}>{settings.email}</a></li>}
              {settings.phone && <li><a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a></li>}
              {settings.address && <li>{settings.address}</li>}
              {settings.instagramUrl && (
                <li><a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              )}
            </ul>
          ) : (
            <p>Contact details coming soon.</p>
          )}
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} {settings.studioName}. All rights reserved.</p>
    </footer>
  );
}
