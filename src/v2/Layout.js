import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './v2.css';
import './pages.css';

export const DONATE_URL = 'https://www.zeffy.com/en-US/donation-form/support-environmental-education';

/* One accent per project, each taken from a patch on the logo. */
export const PROJECT_LINKS = [
  { key: 'farmbeat', to: '/farmbeat', name: 'farmbeat' },
  { key: 'windmill', to: '/windmill', name: 'windmill' },
  { key: 'hackathon', to: '/hackathon', name: 'hackathon' },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);
  const current = (to) => (pathname === to ? 'page' : undefined);

  return (
    <header className="hv2-nav">
      <div className="hv2-wrap hv2-nav-row">
        <Link to="/" className="hv2-wordmark" onClick={close}>chameleon</Link>
        <button
          type="button"
          className="hv2-menu-btn"
          aria-expanded={open}
          aria-controls="hv2-links"
          onClick={() => setOpen(v => !v)}
        >
          {open ? 'close' : 'menu'}
        </button>
        <nav id="hv2-links" className={`hv2-links${open ? ' is-open' : ''}`} aria-label="Main">
          <Link to="/about" aria-current={current('/about')} onClick={close}>about</Link>
          <Link to="/chapters" aria-current={current('/chapters')} onClick={close}>chapters</Link>
          <span className="hv2-nav-projects">
            {PROJECT_LINKS.map(p => (
              <Link key={p.key} to={p.to} data-project={p.key} aria-current={current(p.to)} onClick={close}>
                <i aria-hidden="true" />{p.name}
              </Link>
            ))}
          </span>
          <a className="hv2-btn hv2-btn-solid" href={DONATE_URL} target="_blank" rel="noreferrer">give</a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="hv2-footer">
      <div className="hv2-wrap hv2-footer-grid">
        <div>
          <span className="hv2-footer-word">chameleon</span>
          <span className="hv2-footer-tag">a breath of fresh air</span>
        </div>
        <div>
          <span className="hv2-mono">contact</span>
          <a href="https://www.google.com/maps/search/?api=1&query=1811+211th+Ave+SE,+Sammamish,+WA+98075-9260" target="_blank" rel="noopener noreferrer">
            1811 211th Ave SE<br />Sammamish, WA 98075-9260
          </a>
          <a href="mailto:info@chameleoncamps.org">info@chameleoncamps.org</a>
          <a href="tel:+14252954118">425.295.4118</a>
        </div>
        <div>
          <span className="hv2-mono">follow</span>
          <a href="https://www.instagram.com/chameleoncamps/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/company/chameleon-camps" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
        <div>
          <span className="hv2-mono">land acknowledgement</span>
          <p>
            Chameleon acknowledges that we are on the Indigenous Land of Coast Salish peoples who
            have reserved treaty rights to this land, specifically the Snoqualmie Indian Tribe.
          </p>
        </div>
      </div>
      <div className="hv2-wrap">
        <div className="hv2-credits hv2-mono">
          <span>Ayush Agarwal · Andrew Wang · Kruthik Ankam</span>
          <span>© 2026 Chameleon Camps · 501(c)(3) nonprofit · EIN 99-3456787</span>
        </div>
      </div>
    </footer>
  );
}

/* Page shell shared by every v2 page. `project` sets the page's accent colour. */
export function Page({ project, children }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) { target.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="hv2" data-project={project}>
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

/* Title block for inner pages: mono tag, lower-case heading, one paragraph. */
export function PageHeader({ tag, title, children }) {
  return (
    <header className="hv2-wrap hv2-page-head">
      {tag && <p className="hv2-mono hv2-tag">{tag}</p>}
      <h1>{title}</h1>
      {children && <p className="hv2-lede">{children}</p>}
    </header>
  );
}

/* A row of big numbers with mono labels. `items` is [[value, label], ...]. */
export function Readings({ items, label }) {
  return (
    <section className="hv2-wrap hv2-reads" aria-label={label} style={{ '--cols': items.length }}>
      {items.map(([value, text]) => (
        <div key={text}><b>{value}</b><span className="hv2-mono">{text}</span></div>
      ))}
    </section>
  );
}

/* A photo with numbered marks and a legend, like a field guide plate. */
export function PinnedPhoto({ src, alt, pins }) {
  return (
    <figure className="hv2-figure">
      <div className="hv2-shot">
        <img src={src} alt={alt} />
        {pins.map((p, i) => (
          <span key={p.text} className="hv2-pin" style={{ left: p.left, top: p.top }} aria-hidden="true">{i + 1}</span>
        ))}
      </div>
      <figcaption>
        <ol className="hv2-legend">
          {pins.map((p, i) => <li key={p.text}><b>{i + 1}</b>{p.text}</li>)}
        </ol>
      </figcaption>
    </figure>
  );
}

export const MICROBIT_PINS = [
  { left: '69.5%', top: '42.5%', text: 'micro:bit. The LED grid shows the reading.' },
  { left: '62%', top: '48%', text: 'Sensor in the soil, electronics above it.' },
  { left: '62.5%', top: '22%', text: 'USB from the classroom laptop for power and code.' },
];
