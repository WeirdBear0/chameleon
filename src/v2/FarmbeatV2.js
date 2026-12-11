import React from 'react';
import { Page, PageHeader, PinnedPhoto, MICROBIT_PINS } from './Layout';
import { SIMPLE_CODE, ADVANCED_CODE } from '../external-nav/farmbeat';
import potPhoto from '../home-components/carousel-pics/carousel7.webp';
import kitPhoto from '../home-components/carousel-pics/IMG_1956.webp';
import './pages.css';

export default function FarmbeatV2() {
  return (
    <Page project="farmbeat">
      <PageHeader tag="project 01 · soil moisture kit" title="farmbeat">
        The farmbeat is a tool that integrates software and AI with relatively simple hardware to
        aid data analysis with respect to agriculture. It is also an education initiative designed
        to teach students the basics of electronics, data construction, and, ultimately, AI.
      </PageHeader>

      <div className="hv2-wrap hv2-block">
        <PinnedPhoto
          src={potPhoto}
          alt="A micro:bit standing in a terracotta pot of soil on a classroom desk, its LEDs lit, plugged into a laptop"
          pins={MICROBIT_PINS}
        />
      </div>

      <section className="hv2-wrap hv2-block hv2-two hv2-two-center">
        <div>
          <h2>what is a micro:bit?</h2>
          <p className="hv2-para">
            micro:bit is a small, programmable device featuring a 5x5 LED matrix for visual
            output, two programmable buttons, and an accelerometer and compass for motion and
            orientation sensing. Our use case utilizes a soil moisture sensor which triggers
            visual output on the micro:bit.
          </p>
        </div>
        <img className="hv2-photo" src={kitPhoto} alt="FarmBeats kit, soil sensor and seed bag on a display table" loading="lazy" />
      </section>

      <div className="hv2-wrap hv2-block"><article className="hv2-prose">
        <p className="hv2-mono hv2-tag">project instructions</p>

        <h2>overview</h2>
        <p>
          For this simple Chameleon project, you will be setting up a digital soil prong powered
          by a BBC micro:bit. The goal of this project is to grow an assortment of microgreens and
          lentils. The soil prong will provide you when to water the plants you set up &amp; will
          locally collect moisture, light, and temperature data for Team Chameleon to study. Once
          the project is over, you can then upload the file onto a Google Form, which we will use
          to optimize our curriculum and environmental understanding.
        </p>

        <h2>seed prep</h2>
        <p>
          Inside the tote bag you received, there will be a small parchment paper pouch, tied with
          twine. Untie this pouch with caution, since there are many small seeds inside. The seeds
          are an assortment of lentils, and before they can be planted in dirt, they need to be
          soaked overnight. Place the seeds in a container of water and let it sit for 8 hours.
          After this, the seeds are ready to be planted.
        </p>

        <h2>soil prep</h2>
        <p>
          For the soil and pot setup, anything will suffice. As long as your pot is big enough to
          hold the soil prong, it’ll support the seeds too. Soil that is most like garden dirt is
          optimal, and dirt with wood chips or stones should try to be avoided.
        </p>

        <h2>micro:bit setup</h2>
        <ol>
          <li>Take out battery pack and insert two batteries inside</li>
          <li>Unfold cardstock battery sleeve and follow folding steps specified on the front</li>
          <li>Once the battery sleeve is on, take out the micro:bit and the Kritonik soil moisture prong</li>
          <li>Grab three screws and three bolts from the bag</li>
          <li>Insert the screws into the corresponding holes on the micro:bit and the prong labeled P1, 3V and GND</li>
          <li>Once these are secured, use the empty holes on the cardstock sleeve to secure the microbit to the battery pack</li>
          <li>Grab the dangling wire from the battery pack and insert it into the large white port on the left of the micro:bit</li>
          <li>
            Write code at{' '}
            <a href="https://makecode.microbit.org/#editor" target="_blank" rel="noreferrer">makecode.microbit.org/#editor</a>*
          </li>
          <li>
            Connect the micro:bit to your computer using the included micro USB cable. Accept the
            request to mount to your computer. In the MakeCode editor, click the “Download” option
            which will walk you through the rest of the process.
          </li>
          <li>Here is the code for the simple version:</li>
        </ol>
        <pre className="hv2-code"><code>{SIMPLE_CODE}</code></pre>

        <ol start={11}>
          <li>Here is the advanced code that is capable of saving data to your micro:bit’s flash memory:</li>
        </ol>
        <pre className="hv2-code"><code>{ADVANCED_CODE}</code></pre>

        <ol start={12}>
          <li>Download code off the makeCode platform</li>
          <li>Insert your soil moisture sensor into a houseplant or some samples you gather and watch the magic happen!</li>
        </ol>
        <p className="hv2-note">
          (all readings from 0-1023 are in microvolts (mV) signifying the conductivity of your soil)
        </p>

        <h2>*micro:bit code</h2>
        <p>
          No coding or applications need to be installed in order to program your micro:bit.
          Instead, microsoft makecode will be used and all data collected by your micro:bit setup
          will be downloaded locally.
        </p>
        <p>
          Example:{' '}
          <a href="https://makecode.microbit.org/_CVKezXgyudzb" target="_blank" rel="noreferrer">
            https://makecode.microbit.org/_CVKezXgyudzb
          </a>
        </p>
      </article></div>
    </Page>
  );
}
