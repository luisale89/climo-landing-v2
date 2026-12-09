import React, { useState, useEffect } from "react";
import HeroTelemetryCard from "./TelemetryCard";
import { ArrowRight, Sliders } from "lucide-react";
import { trackEvent } from "../utils/analytics";
import heroArchitectureImg from "../assets/images/hero_hvac_architecture_1796156693624.jpg";
import "../styles/hero.css";

const CLIENT_TYPES = [
  "Farmacias",
  "Retail & Tiendas",
  "Centros Comerciales",
  "Hoteles",
  "Supermercados",
  "Clínicas y Centros Médicos",
  "Edificios Corporativos",
];

const HERO_METRICS = [
  {
    value: "25%",
    label: "Ahorro en mantenimiento",
    detail: "Intervenciones por condición real, no por calendario",
  },
  {
    value: "10–24%",
    label: "Menor consumo eléctrico",
    detail: "Modulación automática según ocupación del espacio",
  },
  {
    value: "< 45 min",
    label: "Instalación por unidad",
    detail: "Sensores no invasivos sin detener la operación",
  },
  {
    value: "24/7",
    label: "Autonomía Edge + Nube",
    detail: "Continúa regulando equipos incluso sin internet",
  },
];

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = CLIENT_TYPES[textIndex];
    const typingSpeed = isDeleting ? 35 : 70;
    let pauseTimer = null;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const nextText = currentFullText.substring(0, displayText.length + 1);
        setDisplayText(nextText);
        if (nextText.length === currentFullText.length) {
          pauseTimer = setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        const nextText = currentFullText.substring(0, displayText.length - 1);
        setDisplayText(nextText);
        if (nextText.length === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % CLIENT_TYPES.length);
        }
      }
    }, typingSpeed);

    return () => {
      clearTimeout(timer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [displayText, isDeleting, textIndex]);

  const handleCtaClick = (actionName) => {
    trackEvent("hero_cta_clicked", { action: actionName });
  };

  return (
    <section className="hero-section">
      {/* Imagen arquitectónica de fondo con scrim medido */}
      <div className="hero-backdrop" aria-hidden="true">
        <img
          src={heroArchitectureImg}
          alt=""
          className="hero-backdrop-img"
          referrerPolicy="no-referrer"
        />
        <div className="hero-backdrop-scrim" />
      </div>

      <div className="container hero-wrapper">
        <div className="hero-container">
          {/* Columna Izquierda: Propuesta de Valor */}
          <div className="hero-content">
            <div className="hero-kicker">
              <span className="kicker-prefix">Telemetría y Control IoT</span>
              <span className="kicker-separator" aria-hidden="true">
                ·
              </span>
              <strong className="typewriter-text" translate="no">
                <span>{displayText}</span>
                <span className="cursor" aria-hidden="true">
                  |
                </span>
              </strong>
            </div>

            <h1 className="hero-title">
              Control IoT y mantenimiento predictivo para{" "}
              <span className="highlight-teal">
                flotas de climatización y aire acondicionado
              </span>
            </h1>

            <p className="hero-description">
              Elimine el desperdicio eléctrico en espacios vacíos y anticipe
              fallas críticas en compresores. Supervise corriente, temperatura y
              ocupación 24/7 desde una plataforma centralizada para múltiples
              sedes.
            </p>

            <div className="hero-cta-group">
              <a
                href="#contacto"
                className="btn-cta hero-btn-primary"
                onClick={() => handleCtaClick("Solicitar Demo Piloto")}
              >
                <span>Solicitar Demo Piloto</span>
                <ArrowRight size={18} />
              </a>

              <a
                href="#roi"
                className="hero-btn-secondary"
                onClick={() => handleCtaClick("Calcular Ahorro")}
              >
                <Sliders size={17} />
                <span>Calcular ROI de mi Flota</span>
              </a>
            </div>
          </div>

          {/* Columna Derecha: Consola interactiva de Telemetría */}
          <div className="hero-visual">
            <HeroTelemetryCard />
          </div>
        </div>

        {/* Franja inferior de 4 métricas de impacto */}
        <div className="hero-kpi-strip">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="hero-kpi-item">
              <div className="hero-kpi-value mono-metric">{metric.value}</div>
              <div className="hero-kpi-label">{metric.label}</div>
              <p className="hero-kpi-detail">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
