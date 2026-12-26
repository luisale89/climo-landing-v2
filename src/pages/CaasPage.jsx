import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CaasHero from "../components/caas/CaasHero";
import CaasProblems from "../components/caas/CaasProblems";
import CaasHowItWorks from "../components/caas/CaasHowItWorks";
import CaasComparison from "../components/caas/CaasComparison";
import CaasLegalBenefits from "../components/caas/CaasLegalBenefits";
import CaasPricingSection from "../components/caas/CaasPricingSection";
import CaasFaq from "../components/caas/CaasFaq";
import CaasContactForm from "../components/caas/CaasContactForm";
import { usePageMeta } from "../utils/usePageMeta";

export default function CaasPage() {
  usePageMeta({
    title: "CLIMO CaaS | Climatización Administrada por Uso para Locales",
    description:
      "Protege los equipos HVAC de tus locales en alquiler. Medición por uso real (TR-h), cobro al inquilino, mantenimiento automático y respaldo legal.",
    path: "/caas",
  });

  return (
    <div className="app-container">
      <Navbar />
      <main>
        <CaasHero />
        <CaasProblems />
        <CaasHowItWorks />
        <CaasComparison />
        <CaasLegalBenefits />
        <CaasPricingSection />
        <CaasFaq />
        <CaasContactForm />
      </main>
      <Footer />
    </div>
  );
}
