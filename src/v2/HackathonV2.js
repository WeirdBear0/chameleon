import React from 'react';
import { Page, PageHeader, Readings } from './Layout';
import hackathonMain from '../external-nav/hackathon-pics/hackathon-main.jpg';
import hackathon1 from '../external-nav/hackathon-pics/hackathon-1.jpg';
import hackathon2 from '../external-nav/hackathon-pics/hackathon-2.png';
import hackathon3 from '../external-nav/hackathon-pics/hackathon-3.jpg';
import hackathon4 from '../external-nav/hackathon-pics/hackathon-4.jpg';
import hackathon5 from '../external-nav/hackathon-pics/hackathon-5.png';
import hackathon6 from '../external-nav/hackathon-pics/hackathon-6.png';
import './pages.css';

const PHOTOS = [hackathon1, hackathon2, hackathon3, hackathon4, hackathon5, hackathon6];

export default function HackathonV2() {
  return (
    <Page project="hackathon">
      <PageHeader tag="event · 15 aug 2025 · kcls sammamish" title="hackathon 2025">
        Chameleon successfully hosted its first Envirotech Hackathon, where teams built six
        innovative prototypes combining hardware and software to tackle environmental challenges
        such as water quality, runoff, and opium farming. The event was made possible through
        support from KCLS Sammamish and the dedication of all participating teams.
      </PageHeader>

      <Readings
        label="Hackathon in numbers"
        items={[
          ['$700', 'given away in cash prizes'],
          ['28', 'student competitors'],
          ['12', 'teams'],
        ]}
      />

      <section className="hv2-wrap hv2-block">
        <img className="hv2-photo hv2-photo-wide" src={hackathonMain} alt="A laptop wired to sensors and a small display on a hackathon table" />
        <dl className="hv2-facts">
          <div><dt className="hv2-mono">date</dt><dd>August 15, 2025</dd></div>
          <div><dt className="hv2-mono">location</dt><dd>KCLS Sammamish</dd></div>
          <div><dt className="hv2-mono">theme</dt><dd>Sustainable Innovation</dd></div>
        </dl>
      </section>

      <section className="hv2-wrap hv2-block">
        <h2>from the day</h2>
        <div className="hv2-photo-grid">
          {PHOTOS.map((src, i) => (
            <img key={src} src={src} alt={`Hackathon 2025, scene ${i + 1}`} loading="lazy" />
          ))}
        </div>
      </section>
    </Page>
  );
}
