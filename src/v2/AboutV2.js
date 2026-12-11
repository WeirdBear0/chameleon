import React from 'react';
import { Link } from 'react-router-dom';
import { Page, PageHeader, Readings } from './Layout';
import './pages.css';

const HISTORY = [
  { when: 'apr 2024', what: 'Founded by high school students in Sammamish, WA.' },
  { when: 'jun 2024', what: 'Recognized by the IRS as a 501(c)(3) nonprofit.' },
  { when: 'summer 2025', what: 'Hosted our first wind turbine workshop, where students built and programmed working turbines.' },
  { when: 'aug 2025', what: 'Ran our first Envirotech Hackathon at KCLS Sammamish: 28 students, 12 teams, $700 in prizes.' },
  { when: 'today', what: 'Bringing Farmbeat to classrooms and preparing our next round of workshops.' },
];

export default function AboutV2() {
  return (
    <Page>
      <PageHeader tag="est. 19 apr 2024 · sammamish, wa" title="about chameleon">
        A student-led 501(c)(3) nonprofit teaching environmental science through hands-on projects.
      </PageHeader>

      <Readings
        label="Chameleon in numbers"
        items={[
          ['2,000+', 'kids reached'],
          ['$20k', 'raised for education'],
          ['2024', 'founded in sammamish'],
        ]}
      />

      <div className="hv2-wrap hv2-block hv2-two">
        <section>
          <h2>our mission</h2>
          <ul className="hv2-list">
            <li>Give every student a real connection to the environment.</li>
            <li>Teach environmental science through STEM, art, and building things by hand.</li>
            <li>Make learning tactile and outdoors, not just another coding class.</li>
          </ul>
        </section>

        <section className="hv2-feature" data-project="farmbeat">
          <span className="hv2-mono hv2-tag">current program</span>
          <h2>farmbeat</h2>
          <ul className="hv2-list">
            <li>Students wire a micro:bit to a soil-moisture sensor.</li>
            <li>They learn electronics, data collection, and how technology supports agriculture.</li>
            <li>Free step-by-step instructions are available for any classroom.</li>
          </ul>
          <Link className="hv2-more" to="/farmbeat">explore farmbeat →</Link>
        </section>
      </div>

      <section className="hv2-wrap hv2-block">
        <h2>our story</h2>
        <ol className="hv2-timeline">
          {HISTORY.map(item => (
            <li key={item.when}>
              <span className="hv2-mono">{item.when}</span>
              <span>{item.what}</span>
            </li>
          ))}
        </ol>
        <p className="hv2-after">
          See past projects: <Link to="/windmill">wind turbine</Link> · <Link to="/hackathon">hackathon</Link>
        </p>
      </section>

      <section className="hv2-wrap hv2-block">
        <h2>organization</h2>
        <ul className="hv2-list">
          <li>Chameleon Camps is a 501(c)(3) nonprofit, <span className="hv2-nowrap">EIN 99-3456787</span>. Donations are tax-deductible.</li>
          <li>Based in Sammamish, Washington.</li>
          <li>Reach us at <a href="mailto:info@chameleoncamps.org">info@chameleoncamps.org</a>.</li>
        </ul>
      </section>
    </Page>
  );
}
