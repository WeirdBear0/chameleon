import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './home-v2.css';

import mark from '../mainLogo.svg';
import { quotes } from '../home-components/quotes';
import allPhotos from '../home-components/photosList';

import heroPhoto from '../home-components/carousel-pics/carousel7.webp';
import farmbeatPhoto from '../home-components/carousel-pics/IMG_1956.webp';
import windmillPhoto from '../external-nav/windmill-pics/IMG_0271.jpg';
import hackathonPhoto from '../external-nav/hackathon-pics/hackathon-1.jpg';

import republic from '../home-components/republicclear.png';
import give from '../home-components/msft_give.png';
import fm from '../home-components/fm.png';
import fish from '../home-components/FISH.png';
import cornell from '../home-components/CORNELL.webp';
import rev from '../home-components/REV.png';

const DONATE_URL = 'https://www.zeffy.com/en-US/donation-form/support-environmental-education';
const FOUNDED = new Date('2024-04-19T00:00:00');

/* One accent per project, each taken from a patch on the logo. */
const PROJECTS = [
  {
    key: 'farmbeat', to: '/farmbeat', name: 'farmbeat', tag: 'project 01 · oct 2024 – mar 2025',
    photo: farmbeatPhoto, alt: 'FarmBeats kit and soil sensor on a display table',
    text: 'A soil moisture kit that teaches electronics, data and, ultimately, AI.',
    reads: [['50+', 'kits'], ['4', 'events']],
  },
  {
    key: 'windmill', to: '/windmill', name: 'windmill', tag: 'project 02 · apr – jun 2025',
    photo: windmillPhoto, alt: 'A hand holding a laser-cut wooden windmill part',
    text: 'A laser-cut wind turbine with a small motor. Spin it by hand and the LED lights.',
    reads: [['23', 'windmills made'], ['75+', 'students']],
  },
  {
    key: 'hackathon', to: '/hackathon', name: 'hackathon', tag: 'event · 15 aug 2025',
    photo: hackathonPhoto, alt: 'A microcontroller board with a lit display reading Hackathon',
    text: 'One afternoon of teams building with real hardware.',
    reads: [['28', 'participants'], ['12', 'teams']],
  },
];

const PARTNERS = [
  { image: republic, name: 'Republic Services', link: 'https://www.republicservices.com' },
  { image: give, name: 'Microsoft Give', link: 'https://www.microsoft.com/en-us/corporate-responsibility/philanthropies/employee-engagement' },
  { image: fm, name: 'Future Martians FRC 9023', link: 'https://futuremartians.org' },
  { image: cornell, name: 'Cornell University', link: 'https://www.cornell.edu' },
  { image: rev, name: 'REV Ithaca', link: 'https://www.revithaca.com' },
  { image: fish, name: 'Friends of the Issaquah Salmon Hatchery', link: 'https://issaquahfish.org' },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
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
          <Link to="/about" onClick={close}>about</Link>
          <a href="#build" onClick={close}>projects</a>
          <Link to="/chapters" onClick={close}>chapters</Link>
          <a href="#join" onClick={close}>workshops</a>
          <a className="hv2-btn hv2-btn-solid" href={DONATE_URL} target="_blank" rel="noreferrer">give</a>
        </nav>
      </div>
    </header>
  );
}

function Lightbox({ index, onClose, onStep }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onStep(-1);
      if (e.key === 'ArrowRight') onStep(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onStep]);
  return (
    <div className="hv2-lightbox" role="dialog" aria-modal="true" aria-label="Photo" onClick={onClose}>
      <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); onStep(-1); }}>&#8249;</button>
      <img src={allPhotos[index]} alt="" onClick={(e) => e.stopPropagation()} />
      <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); onStep(1); }}>&#8250;</button>
      <button type="button" className="hv2-lightbox-close" aria-label="Close" onClick={onClose}>&#x2715;</button>
    </div>
  );
}

export default function HomeV2() {
  const quote = useMemo(() => quotes[Math.floor(Math.random() * quotes.length)], []);
  const daysActive = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.floor((today - FOUNDED) / 86400000);
  }, []);
  const [lightbox, setLightbox] = useState(null);
  const step = (d) => setLightbox(i => (i + d + allPhotos.length) % allPhotos.length);

  return (
    <div className="hv2">
      <Nav />

      <main>
        <section className="hv2-hero">
          <div className="hv2-wrap hv2-hero-top">
            <img className="hv2-supermark" src={mark} alt="" aria-hidden="true" />
            <p className="hv2-mono">student-led · 501(c)(3) · est. 19 apr 2024 · sammamish, wa</p>
            <h1>a breath of<br />fresh air</h1>
            <p className="hv2-lede">
              A new take on envirotech. We teach environmental science through
              things students build with their own hands.
            </p>
            <div className="hv2-actions">
              <Link className="hv2-btn hv2-btn-solid" to="/chapters">start a chapter</Link>
              <a className="hv2-btn" href={DONATE_URL} target="_blank" rel="noreferrer">give</a>
            </div>
          </div>

          <figure className="hv2-wrap hv2-figure">
            <div className="hv2-shot">
              <img src={heroPhoto} alt="A micro:bit standing in a terracotta pot of soil on a classroom desk, its LEDs lit, plugged into a laptop" />
              <span className="hv2-pin" style={{ left: '69.5%', top: '42.5%' }} aria-hidden="true">1</span>
              <span className="hv2-pin" style={{ left: '62%', top: '48%' }} aria-hidden="true">2</span>
              <span className="hv2-pin" style={{ left: '62.5%', top: '22%' }} aria-hidden="true">3</span>
            </div>
            <figcaption>
              <ol className="hv2-legend">
                <li><b>1</b>micro:bit. The LED grid shows the reading.</li>
                <li><b>2</b>Sensor in the soil, electronics above it.</li>
                <li><b>3</b>USB from the classroom laptop for power and code.</li>
              </ol>
            </figcaption>
          </figure>
        </section>

        <section className="hv2-wrap hv2-reads" aria-label="Chameleon in numbers">
          <div><b>2,000+</b><span className="hv2-mono">kids reached</span></div>
          <div><b>5</b><span className="hv2-mono">projects made</span></div>
          <div><b>{daysActive.toLocaleString('en-US')}</b><span className="hv2-mono">days active</span></div>
          <div><b>$20k</b><span className="hv2-mono">raised</span></div>
        </section>

        <section className="hv2-wrap hv2-story">
          <div>
            <h2>our story</h2>
            <p>
              In a world flooded with endless entertainment, internet and social media, we realized
              that there was a lack of genuine experiences in our community. At Chameleon, we create
              engaging projects and lessons that are designed to bring youth into the moment and
              spark ideas and wonder!
            </p>
          </div>
          <div>
            <h2>our goal</h2>
            <p>
              We believe that everyone needs to have a real connection to their environment, and
              deserve to be taught that in an engaging, unique way, different from your average
              coding class.
            </p>
            <Link className="hv2-more" to="/about">more about us →</Link>
          </div>
          <blockquote>
            <p>“{quote.text}”</p>
            <cite className="hv2-mono">{quote.author}</cite>
          </blockquote>
        </section>

        <section className="hv2-wrap hv2-build" id="build">
          <h2>what we build</h2>
          <div className="hv2-projects">
            {PROJECTS.map(p => (
              <Link key={p.key} to={p.to} className="hv2-project" data-project={p.key}>
                <img src={p.photo} alt={p.alt} loading="lazy" />
                <span className="hv2-mono hv2-tag">{p.tag}</span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <div className="hv2-project-reads">
                  {p.reads.map(([v, l]) => (
                    <span key={l}><b>{v}</b><span className="hv2-mono">{l}</span></span>
                  ))}
                </div>
                <span className="hv2-project-link">open {p.name} →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="hv2-wrap hv2-join" id="join">
          <h2>the secrets of nature are hidden in plain sight</h2>
          <div className="hv2-routes">
            <div>
              <span className="hv2-mono">for students</span>
              <h3>start a chapter</h3>
              <p>Bring Chameleon to your school. Chapters are student-led communities bringing hands-on nature science to youth.</p>
              <Link className="hv2-more" to="/chapters">see the chapters →</Link>
            </div>
            <div>
              <span className="hv2-mono">for families and teachers</span>
              <h3>workshops</h3>
              <p>Workshops are returning soon. Write to us and we will tell you when the next one opens.</p>
              <a className="hv2-more" href="mailto:info@chameleoncamps.org">info@chameleoncamps.org</a>
            </div>
            <div>
              <span className="hv2-mono">for supporters</span>
              <h3>give</h3>
              <p>Donations pay for the kits and materials students build with.</p>
              <a className="hv2-more" href={DONATE_URL} target="_blank" rel="noreferrer">donate on Zeffy →</a>
            </div>
          </div>
        </section>

        <section className="hv2-wrap hv2-partners">
          <h2>partnered with</h2>
          <div className="hv2-partner-row">
            {PARTNERS.map(p => (
              <a key={p.name} href={p.link} target="_blank" rel="noopener noreferrer">
                <img src={p.image} alt={p.name} loading="lazy" />
              </a>
            ))}
          </div>
        </section>

        <section className="hv2-wrap hv2-gallery">
          <h2>from the field</h2>
          <div className="hv2-grid">
            {allPhotos.map((src, i) => (
              <button type="button" key={i} onClick={() => setLightbox(i)} aria-label={`Open photo ${i + 1}`}>
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </section>
      </main>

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
        <div className="hv2-wrap hv2-credits hv2-mono">
          <span>Ayush Agarwal · Andrew Wang · Kruthik Ankam</span>
          <span>© 2026 Chameleon Camps · 501(c)(3) nonprofit · EIN 99-3456787</span>
        </div>
      </footer>

      {lightbox !== null && (
        <Lightbox index={lightbox} onClose={() => setLightbox(null)} onStep={step} />
      )}
    </div>
  );
}
