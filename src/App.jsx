import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Brands from "./pages/brands/Brands";
import Models from "./pages/models/Models";
import GuitarDetails from "./pages/GuitarDetails/GuitarDetails";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { LanguageProvider } from "./context/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Brands />} />
          <Route path="/models/:brandId" element={<Models />} />
          <Route
            path="/details/:brandId/:modelId"
            element={<GuitarDetails />}
          />
        </Routes>
        <Footer />
      </Router>
    </LanguageProvider>
  );
}

export default App;
