import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import "./styles/global.css";
import HomePage from "./pages/HomePage";
import FlotasPage from "./pages/FlotasPage";
import CaasPage from "./pages/CaasPage";
import NotFound from "./components/NotFound";
import ScrollToTop from "./components/scrollToTop";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/flotas" element={<FlotasPage />} />
        <Route path="/caas" element={<CaasPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
