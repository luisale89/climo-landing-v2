import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CorporateHero from "../components/home/CorporateHero";
import AboutTechnology from "../components/home/AboutTechnology";
import BusinessLines from "../components/home/BusinessLines";
import SolutionsShowcase from "../components/home/SolutionsShowcase";
import Testimonials from "../components/Testimonials";
import CorporateContactForm from "../components/home/CorporateContactForm";
import { usePageMeta } from "../utils/usePageMeta";

const LEGACY_FLOTAS_HASHES = new Set([
  "#modelos",
  "#precios",
  "#roi",
  "#faq",
  "#testimonios",
]);

export default function HomePage() {
  const { hash } = useLocation();
  const navigate = useNavigate();

  usePageMeta({
    title: "CLIMO | Ingeniería HVAC, Mantenimiento e IoT Industrial",
    description:
      "Instalamos, mantenemos y monitoreamos sistemas de climatización y aire acondicionado de cualquier capacidad. Gestión de Flotas HVAC y CaaS.",
    path: "/",
  });

  useEffect(() => {
    if (!hash) return;
    if (LEGACY_FLOTAS_HASHES.has(hash)) {
      navigate(`/flotas${hash}`, { replace: true });
      return;
    }
    if (hash === "#tecnologia") {
      navigate("/#nosotros", { replace: true });
    }
  }, [hash, navigate]);

  return (
    <div className="app-container">
      <Navbar />
      <main>
        <CorporateHero />
        <AboutTechnology />
        <BusinessLines />
        <SolutionsShowcase />
        <Testimonials
          id="sectores"
          kickerNumber="04"
          kickerLabel="Sectores y Casos"
          title="Respaldado por operaciones comerciales reales"
          subtitle="Nuestra tecnología propia acompaña a cadenas retail, farmacias, centros comerciales, supermercados y hoteles en Venezuela."
        />
        <CorporateContactForm />
      </main>
      <Footer />
    </div>
  );
}
