import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Cpu,
  ExternalLink,
  Sliders,
  Layers,
  Tag,
} from "lucide-react";
import { trackEvent } from "../utils/analytics";
import ClimoLogo from "./ClimoLogo";
import "../styles/not-found.css";

const QUICK_ROUTES = [
  {
    to: "/#tecnologia",
    label: "Tecnología CLIMO IoT",
    detail: "Sensado no invasivo, radar mmWave y Edge offline",
    icon: Cpu,
  },
  {
    to: "/#modelos",
    label: "Modelos de Servicio",
    detail: "Coordinación Inteligente o Servicio Integral",
    icon: Layers,
  },
  {
    to: "/#precios",
    label: "Estructura de Precios",
    detail: "Implementación única y escala SaaS por volumen",
    icon: Tag,
  },
  {
    to: "/#roi",
    label: "Calculadora ROI",
    detail: "Estime el ahorro y retorno de su flota HVAC",
    icon: Sliders,
  },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function NotFound() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prevTitle = document.title;
    const robotsMeta = document.querySelector('meta[name="robots"]');
    const prevRobots = robotsMeta?.getAttribute("content");

    document.title = "Página no encontrada (404) | CLIMO";
    if (robotsMeta) {
      robotsMeta.setAttribute("content", "noindex, nofollow");
    }

    trackEvent("page_not_found", {
      path: window.location.pathname,
    });

    return () => {
      document.title = prevTitle;
      if (robotsMeta && prevRobots) {
        robotsMeta.setAttribute("content", prevRobots);
      }
    };
  }, []);

  return (
    <div className="not-found-page">
      <header className="not-found-topbar">
        <div className="container not-found-topbar-inner">
          <Link to="/" className="not-found-brand" aria-label="CLIMO Inicio">
            <ClimoLogo variant="light" size={32} />
          </Link>

          <div className="not-found-topbar-actions">
            <a
              href="https://63b99a7746f437000917e353.tago.run/"
              target="_blank"
              rel="noopener noreferrer"
              className="not-found-app-btn"
              onClick={() =>
                trackEvent("login_button_clicked", { location: "not_found" })
              }
            >
              <span>Acceso App Clientes</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main className="not-found-main">
        <div className="container not-found-grid">
          <div className="not-found-copy">
            <div className="not-found-eyebrow">
              <Compass size={15} aria-hidden="true" />
              <span className="mono-metric">
                Error 404 · Ruta no disponible
              </span>
            </div>

            <h1 className="not-found-title">
              Esta dirección no existe dentro de CLIMO
            </h1>

            <p className="not-found-desc">
              El enlace que intenta consultar fue movido o contiene un error de
              escritura. Puede regresar al inicio o ir directamente a las
              secciones técnicas y comerciales de la plataforma.
            </p>

            <div className="not-found-actions">
              <Link to="/" className="btn-cta">
                <ArrowLeft size={17} aria-hidden="true" />
                <span>Volver al inicio</span>
              </Link>

              <Link to="/#contacto" className="not-found-secondary-btn">
                <span>Solicitar Demo Piloto</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside
            className="not-found-panel"
            aria-label="Diagnóstico de ruta y accesos rápidos"
          >
            <div className="not-found-panel-header">
              <span className="mono-metric panel-status-label">
                Diagnóstico de navegación
              </span>
              <span className="mono-metric panel-code-tag">HTTP 404</span>
            </div>

            <div className="not-found-path-box">
              <span className="path-box-label">Ruta solicitada</span>
              <code className="mono-metric path-box-value" title={pathname}>
                {pathname}
              </code>
            </div>

            <div className="not-found-links-heading">
              Accesos directos de plataforma
            </div>

            <nav className="not-found-quick-links" aria-label="Accesos rápidos">
              {QUICK_ROUTES.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="not-found-quick-item"
                  >
                    <span className="quick-item-icon" aria-hidden="true">
                      <IconComponent size={16} />
                    </span>
                    <span className="quick-item-text">
                      <strong>{item.label}</strong>
                      <span>{item.detail}</span>
                    </span>
                    <ArrowRight
                      size={15}
                      className="quick-item-arrow"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      </main>

      <footer className="not-found-footer">
        <div className="container not-found-footer-inner">
          <span>&copy; {CURRENT_YEAR} CLIMO IoT Solutions</span>
          <a href="mailto:contacto@climo.com.ve">contacto@climo.com.ve</a>
        </div>
      </footer>
    </div>
  );
}
