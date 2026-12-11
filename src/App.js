import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import './App.css';

import Home from './Home';
import HomeV2 from './home-v2/HomeV2';
import Farmbeat from './external-nav/farmbeat';
import Windmill from './external-nav/windmill';
import Hackathon from './external-nav/hackathon';
import SignUp from './signup';
import Chapters from './chapters/Chapters';
import AboutPage from './about/AboutPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
          {/* Home redesign. To go back to the old home page, change HomeV2 to Home on the next line. */}
          <Route path="/" element={<HomeV2 />}></Route>
          <Route path="farmbeat" element={<Farmbeat />} />
          <Route path="windmill" element={<Windmill />} />
          <Route path="hackathon" element={<Hackathon />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="chapters" element={<Chapters />} />
          <Route path="about" element={<AboutPage />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}

export default App;