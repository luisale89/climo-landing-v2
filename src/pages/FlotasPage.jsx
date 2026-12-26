import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Problems from "../components/Problems";
import Solution from "../components/Solution";
import ServiceModels from "../components/ServiceModels";
import Pricing from "../components/Pricing";
import RoiCalculator from "../components/RoiCalculator";
import Testimonials from "../components/Testimonials";
import Faq from "../components/Faq";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import { SERVICE_MODELS } from "../data/serviceModels";
import { usePageMeta } from "../utils/usePageMeta";

export default function FlotasPage() {
  const [serviceModel, setServiceModel] = useState(
    SERVICE_MODELS.integral_service,
  );

  usePageMeta({
    title: "CLIMO | Gestión de Flotas HVAC con Control IoT",
    description:
      "Monitoreo IoT 24/7, control térmico por ocupación y mantenimiento predictivo para flotas de aire acondicionado comercial. Ahorra hasta 24% en energía.",
    path: "/flotas",
  });

  const handleSelectModel = (model) => {
    setServiceModel(model);
    const contactSection = document.getElementById("contacto");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Solution />
        <ServiceModels onSelectModel={handleSelectModel} />
        <Pricing bgClass="bg-subtle" />
        <RoiCalculator />
        <Testimonials bgClass="bg-subtle" />
        <Faq />
        <ContactForm
          selectedModel={serviceModel}
          setModel={setServiceModel}
        />
      </main>
      <Footer />
    </div>
  );
}
