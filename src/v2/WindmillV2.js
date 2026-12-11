import React from 'react';
import { Page, PageHeader } from './Layout';
import { steps, arduinoCode } from '../external-nav/windmill';
import './pages.css';

const CODE_STEP = 10; // index of "Paste the code into the Arduino IDE..."
const pad = (n) => String(n).padStart(2, '0');

// Turn a bare https:// address inside a step into a link.
function linkify(text) {
  return text.split(/(https?:\/\/\S+)/).map((part, i) => (
    /^https?:\/\//.test(part)
      ? <a key={i} href={part} target="_blank" rel="noreferrer">{part}</a>
      : part
  ));
}

function Step({ label, img, blurb, children }) {
  return (
    <li className={`hv2-step${img ? '' : ' hv2-step-text'}`}>
      {img && <img src={img} alt={`Step ${label}`} loading="lazy" />}
      <div>
        <span className="hv2-mono hv2-tag">step {label}</span>
        <p>{linkify(blurb)}</p>
        {children}
      </div>
    </li>
  );
}

export default function WindmillV2() {
  return (
    <Page project="windmill">
      <PageHeader tag="project 02 · step-by-step guide" title="windmill">
        Assemble the turbine, wire it to an ESP32C3 microcontroller, and light an LED by
        spinning the blades.
      </PageHeader>

      <section className="hv2-wrap hv2-block">
        <ol className="hv2-steps">
          {steps.map((step, idx) => (
            step.imgs
              ? step.imgs.map((item, i) => (
                <Step key={`${idx}-${i}`} label={`${pad(idx + 1)}.${i + 1}`} img={item.img} blurb={item.blurb} />
              ))
              : (
                <Step key={idx} label={pad(idx + 1)} img={step.img} blurb={step.blurb}>
                  {idx === CODE_STEP && <pre className="hv2-code"><code>{arduinoCode}</code></pre>}
                </Step>
              )
          ))}
        </ol>
      </section>

      <section className="hv2-wrap hv2-block">
        <div className="hv2-callout">
          <h2>congrats on your completed windmill!</h2>
          <p>
            Things to note: When the motor wire is in yellow port 0, hand-spinning the windmill
            will turn on the LED. When the motor wire is plugged into blue port 5V, it will spin
            quickly on its own. For this to work, the microcontroller MUST be connected to power
            using a USB-C cable.
          </p>
        </div>
      </section>
    </Page>
  );
}
