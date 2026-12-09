import React, { useState, useEffect } from "react";
import { ArrowRight, ExternalLink, Menu, X } from "lucide-react";
import { trackEvent } from "../utils/analytics";
import ClimoLogo from "./ClimoLogo";
import "../styles/navbar.css";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["tecnologia", "modelos", "precios", "roi"];
    let frameId = null;

    const updateNavState = () => {
      frameId = null;
      const y = window.scrollY;
      setIsScrolled(y > 12);

      if (y <= 120) {
        setActiveSection("");
        return;
      }

      const triggerY = Math.min(200, window.innerHeight * 0.3);
      let currentId = "";

      for (const id of sectionIds) {
        const sectionEl = document.getElementById(id);
        if (!sectionEl) continue;
        const rect = sectionEl.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          currentId = id;
          break;
        }
      }

      setActiveSection(currentId);
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    trackEvent("navbar_link_clicked", { target_section: sectionId });
  };

  const handleLoginClick = () => {
    setMobileMenuOpen(false);
    trackEvent("login_button_clicked", { location: "navbar" });
  };

  return (
    <header className={`header-wrapper ${isScrolled ? "scrolled" : ""}`}>
      <nav className="navbar" aria-label="Navegación principal">
        <div className="container nav-container">
          {/* Zone 1: Brand Lockup */}
          <a href="#" className="nav-logo" aria-label="CLIMO Inicio">
            <ClimoLogo variant="light" size={32} />
          </a>

          {/* Zone 2: Enlaces de sección */}
          <div className="nav-links">
            <a
              href="#tecnologia"
              className={`nav-link ${activeSection === "tecnologia" ? "active" : ""}`}
              onClick={() => handleNavClick("tecnologia")}
            >
              Tecnología IoT
            </a>
            <a
              href="#modelos"
              className={`nav-link ${activeSection === "modelos" ? "active" : ""}`}
              onClick={() => handleNavClick("modelos")}
            >
              Servicios
            </a>
            <a
              href="#precios"
              className={`nav-link ${activeSection === "precios" ? "active" : ""}`}
              onClick={() => handleNavClick("precios")}
            >
              Precios
            </a>
            <a
              href="#roi"
              className={`nav-link ${activeSection === "roi" ? "active" : ""}`}
              onClick={() => handleNavClick("roi")}
            >
              Calculadora ROI
            </a>
          </div>

          {/* Zone 3: Botón secundario Acceso App Clientes + CTA principal */}
          <div className="nav-actions">
            <a
              href="https://63b99a7746f437000917e353.tago.run/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-app-btn"
              onClick={handleLoginClick}
            >
              <span>Acceso App Clientes</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>

            <a
              href="#contacto"
              className="btn-cta nav-cta"
              onClick={() => handleNavClick("contacto")}
            >
              <span>Solicitar Demo</span>
              <ArrowRight size={16} />
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <div className="container mobile-nav-list">
              <a
                href="#tecnologia"
                className="mobile-nav-link"
                onClick={() => handleNavClick("tecnologia")}
              >
                Tecnología IoT
              </a>
              <a
                href="#modelos"
                className="mobile-nav-link"
                onClick={() => handleNavClick("modelos")}
              >
                Modelos de Servicio
              </a>
              <a
                href="#precios"
                className="mobile-nav-link"
                onClick={() => handleNavClick("precios")}
              >
                Precios
              </a>
              <a
                href="#roi"
                className="mobile-nav-link"
                onClick={() => handleNavClick("roi")}
              >
                Calculadora ROI
              </a>
              <a
                href="https://63b99a7746f437000917e353.tago.run/"
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-app-btn"
                onClick={handleLoginClick}
              >
                <span>Acceso App Clientes</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
              <a
                href="#contacto"
                className="btn-cta mobile-nav-cta"
                onClick={() => handleNavClick("contacto")}
              >
                <span>Solicitar Demo Piloto</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
