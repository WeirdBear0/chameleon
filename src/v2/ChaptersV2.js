import React, { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { Page, PageHeader, Readings } from './Layout';
import { CHAPTERS, REGION_GROUPS, BOARD } from '../chapters/Chapters';
import world from './world-110m.json';
import './pages.css';

const FORM_URL = 'https://forms.gle/NYThghefXy3XG4Mh7';
const geoStyle = { default: { outline: 'none' }, hover: { outline: 'none' }, pressed: { outline: 'none' } };

const countries = new Set(CHAPTERS.map(c => c.country)).size;
const directors = CHAPTERS.reduce((n, c) => n + c.directors.length, 0);

export default function ChaptersV2() {
  const [active, setActive] = useState(null);

  return (
    <Page>
      <PageHeader tag="student-led · school by school" title="our chapters">
        Chameleon chapters are student-led communities bringing hands-on nature science to youth
        across the world.
      </PageHeader>

      <Readings
        label="Chapters in numbers"
        items={[
          [CHAPTERS.length, 'chapters'],
          [countries, 'countries'],
          [directors, 'chapter directors'],
        ]}
      />

      <section className="hv2-wrap hv2-block">
        <div className="hv2-map" role="img" aria-label={`World map with ${CHAPTERS.length} chapters marked in ${REGION_GROUPS.length} regions`}>
          <ComposableMap
            width={800}
            height={400}
            projection="geoNaturalEarth1"
            projectionConfig={{ scale: 153 }}
            style={{ width: '100%', height: 'auto' }}
          >
            <Geographies geography={world}>
              {({ geographies }) =>
                geographies.map(geo => (
                  <Geography key={geo.rsmKey} geography={geo} className="hv2-map-land" style={geoStyle} />
                ))
              }
            </Geographies>
            {REGION_GROUPS.map(rg => (
              <Marker
                key={rg.abbr}
                coordinates={rg.coordinates}
                onMouseEnter={() => setActive(rg.abbr)}
                onMouseLeave={() => setActive(null)}
              >
                <g className="hv2-map-mark">
                  <circle r={active === rg.abbr ? 15 : 12} className="hv2-map-dot" />
                  <text textAnchor="middle" dy="0.35em" className="hv2-map-count">{rg.chapters.length}</text>
                </g>
                {active === rg.abbr && (
                  <text textAnchor="middle" y={-22} className="hv2-map-label">{rg.label}</text>
                )}
              </Marker>
            ))}
          </ComposableMap>
        </div>
        <p className="hv2-mono hv2-map-note">the number on each mark is how many chapters are in that region</p>
      </section>

      <section className="hv2-wrap hv2-block">
        <h2>the schools</h2>
        <ul className="hv2-schools">
          {CHAPTERS.map(ch => (
            <li key={ch.name}>
              <div className="hv2-school-name">
                <h3>{ch.name}</h3>
                <span className="hv2-mono">
                  {ch.city}{ch.state ? `, ${ch.state}` : ''} · {ch.country}
                </span>
              </div>
              <div className="hv2-directors">
                {ch.directors.length === 0 && <span className="hv2-mono">directors coming soon</span>}
                {ch.directors.map(dir => (
                  <div key={dir.name} className="hv2-director">
                    {dir.photo
                      ? <img src={dir.photo} alt="" loading="lazy" />
                      : <span className="hv2-initials" aria-hidden="true">{dir.name.split(' ').map(n => n[0]).join('')}</span>}
                    <div>
                      <b>{dir.name}</b>
                      <span className="hv2-mono">chapter director</span>
                      {dir.outdoorActivity && <span className="hv2-director-likes">Outdoors: {dir.outdoorActivity}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="hv2-wrap hv2-block">
        <h2>our board</h2>
        <div className="hv2-board">
          {BOARD.map(({ name, grade, photo }) => (
            <div key={name}>
              <img src={photo} alt={name} loading="lazy" />
              <b>{name}</b>
              <span className="hv2-mono">grade {grade}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="hv2-wrap hv2-block"><div className="hv2-cta">
        <div>
          <h2>start a chapter</h2>
          <p>
            Interested in bringing Chameleon to your community? Fill out our Chapter Director
            Interest Form and we'll be in touch.
          </p>
        </div>
        <a className="hv2-btn hv2-btn-solid" href={FORM_URL} target="_blank" rel="noopener noreferrer">
          chapter director interest form
        </a>
      </div></section>
    </Page>
  );
}
