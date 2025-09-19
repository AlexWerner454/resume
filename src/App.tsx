import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage/LandingPage";
import HomePage from "./pages/HomePage/HomePage";
import AboutPage from "./pages/AboutPage/AboutPage";

const App: React.FC = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/HomePage" element={<HomePage />} />
          <Route path="/AboutPage" element={<AboutPage />} />
          <Route />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
/*
import AboutPage from "./pages/AboutPage/AboutPage"; // justera sökvägen

function App() {
  return <AboutPage />;
}

export default App;

*/
