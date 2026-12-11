import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import './App.css';

import Home from './Home';
import Farmbeat from './external-nav/farmbeat';
import Windmill from './external-nav/windmill';
import Hackathon from './external-nav/hackathon';
import SignUp from './signup';
import Chapters from './chapters/Chapters';
import AboutPage from './about/AboutPage';

import HomeV2 from './v2/HomeV2';
import FarmbeatV2 from './v2/FarmbeatV2';
import WindmillV2 from './v2/WindmillV2';
import HackathonV2 from './v2/HackathonV2';
import SignUpV2 from './v2/SignUpV2';
import ChaptersV2 from './v2/ChaptersV2';
import AboutV2 from './v2/AboutV2';

// Site redesign (src/v2). Set this to false to show the original pages again.
const USE_V2 = true;

function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={USE_V2 ? <HomeV2 /> : <Home />} />
          <Route path="farmbeat" element={USE_V2 ? <FarmbeatV2 /> : <Farmbeat />} />
          <Route path="windmill" element={USE_V2 ? <WindmillV2 /> : <Windmill />} />
          <Route path="hackathon" element={USE_V2 ? <HackathonV2 /> : <Hackathon />} />
          <Route path="signup" element={USE_V2 ? <SignUpV2 /> : <SignUp />} />
          <Route path="chapters" element={USE_V2 ? <ChaptersV2 /> : <Chapters />} />
          <Route path="about" element={USE_V2 ? <AboutV2 /> : <AboutPage />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}

export default App;
