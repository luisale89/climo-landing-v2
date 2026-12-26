import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, ArrowUp, ExternalLink } from "lucide-react";
import { trackEvent } from "../utils/analytics";
import LegalModal from "./LegalModal";
import ClimoLogo from "./ClimoLogo";
import "../styles/footer.css";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [activeLegalDoc, setActiveLegalDoc] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openLegalModal = (docKey) => {
    setActiveLegalDoc(docKey);
    trackEvent("legal_modal_opened", { document: docKey });
  };

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          {/* Columna 1: Marca */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo" aria-label="CLIMO Inicio">
              <ClimoLogo variant="dark" size={36} />
            </Link>
            <p className="footer-brand-desc">
              Ingeniería HVAC, mantenimiento e IoT industrial con tecnología
              propia para cubrir el ciclo completo de sistemas de climatización
              y refrigeración de cualquier capacidad.
            </p>
            <div className="social-links">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Columna 2: Soluciones */}
          <div className="footer-col">
            <h4>Soluciones</h4>
            <ul className="footer-links">
              <li>
                <Link to="/flotas">Gestión de Flotas HVAC</Link>
              </li>
              <li>
                <Link to="/caas">Climatización por Uso (CaaS)</Link>
              </li>
              <li>
                <Link to="/#servicios">Líneas de negocio</Link>
              </li>
              <li>
                <Link to="/flotas#precios">Precios Flotas</Link>
              </li>
              <li>
                <Link to="/flotas#roi">Calculadora ROI</Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Recursos y Sectores */}
          <div className="footer-col">
            <h4>Recursos</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Inicio · CLIMO</Link>
              </li>
              <li>
                <Link to="/#nosotros">Nosotros &amp; Tecnología</Link>
              </li>
              <li>
                <Link to="/#sectores">Sectores atendidos</Link>
              </li>
              <li>
                <Link to="/flotas#modelos">Modelos de Servicio</Link>
              </li>
              <li>
                <Link to="/caas#comparativa">Comparativa CaaS</Link>
              </li>
              <li>
                <Link to="/flotas#faq">Preguntas Frecuentes</Link>
              </li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div className="footer-col contact-col">
            <h4>Contacto</h4>
            <ul className="contact-info-list">
              <li>
                <MapPin size={15} className="footer-icon" />
                <span>Barquisimeto, Venezuela</span>
              </li>
              <li>
                <Mail size={15} className="footer-icon" />
                <a href="mailto:contacto@climo.com.ve">contacto@climo.com.ve</a>
              </li>
            </ul>
            <a
              href="https://63b99a7746f437000917e353.tago.run/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-app-link"
              onClick={() =>
                trackEvent("login_button_clicked", { location: "footer" })
              }
            >
              <span>Acceso Plataforma Clientes</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p>
            &copy; {CURRENT_YEAR} CLIMO IoT Solutions. Todos los derechos
            reservados.
          </p>
          <div className="legal-links">
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => openLegalModal("privacidad")}
            >
              Política de Privacidad
            </button>
            <span className="dot-separator" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => openLegalModal("terminos")}
            >
              Términos del Servicio
            </button>
            <span className="dot-separator" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => openLegalModal("cookies")}
            >
              Política de Cookies
            </button>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="scroll-top-btn"
            aria-label="Volver arriba"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>

      <LegalModal
        activeDoc={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </footer>
  );
}
