import React from "react";
import {
  Wrench,
  Cpu,
  ArrowRight,
  Check,
  ShieldCheck,
  Zap,
  Plus,
} from "lucide-react";
import { trackEvent } from "../utils/analytics";
import "../styles/pricing.css";

const IMPLEMENTATION_INCLUDES = [
  "Sensores industriales de grado comercial (Tª aire, tubería y corriente)",
  "Radar de presencia mmWave (sin cámaras, 100% privacidad)",
  "Nodo Edge Wi-Fi preconfigurado (Plug & Play)",
  "Comisionamiento y calibración en sitio",
];

const VOLUME_TIERS = [
  {
    range: "1 – 10 equipos",
    price: "$12",
    discount: null,
    note: "Tarifa estándar",
  },
  { range: "11 – 30 equipos", price: "$9", discount: "-25%", sweetSpot: false },
  {
    range: "31 – 90 equipos",
    price: "$8",
    discount: "-33%",
    sweetSpot: true,
    badgeLabel: "Más frecuente",
  },
  {
    range: "91 – 200 equipos",
    price: "$7",
    discount: "-42%",
    sweetSpot: false,
  },
  { range: "200+ equipos", price: "$6", discount: "-50%", sweetSpot: false },
];

export default function Pricing({
  sectionId = "precios",
  kickerNumber = "04",
  kickerLabel = "Estructura Transparente",
  title = "Precios escalables por unidad",
  subtitle = null,
  showRoiLink = true,
  showEnterpriseBar = true,
  bgClass = "bg-light",
} = {}) {
  const handlePricingCtaClick = () => {
    trackEvent("pricing_cta_click", {
      event_category: "Lead Generation",
      event_label: "Barra Retorno B2B Pricing",
    });
  };

  const handleRoiAnchorClick = () => {
    trackEvent("pricing_roi_link_click", {
      event_category: "Engagement",
      event_label: "Simular Ahorro Flota",
    });
  };

  return (
    <section id={sectionId} className={`section-padding ${bgClass}`}>
      <div className="container">
        <div className="pricing-header">
          <div className="section-kicker">
            <span>{kickerNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{kickerLabel}</span>
          </div>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">
            {subtitle || (
              <>
                El servicio combina{" "}
                <strong>dos componentes complementarios</strong>: una
                implementación inicial única para cada equipo y una cuota
                mensual operativa que baja conforme crece su flota.
              </>
            )}
          </p>

          <div className="pricing-formula-bar">
            <span className="formula-step mono-metric">
              1. Monto Inicial (desde $120)
            </span>
            <Plus size={15} className="formula-plus" aria-hidden="true" />
            <span className="formula-step mono-metric">
              2. Operación mensual ($6–$12/mes)
            </span>
          </div>
        </div>

        <div className="pricing-grid">
          {/* Paso 1: Setup Fee obligatorio (CAPEX) */}
          <div className="pricing-card pricing-card--setup">
            <div className="pricing-step-badge mono-metric">
              Paso 1 · Setup Fee (CAPEX)
            </div>

            <div className="pricing-card-meta">
              <Wrench
                size={18}
                className="icon-teal-color"
                aria-hidden="true"
              />
              <span>Instalación y puesta en marcha · Pago inicial único</span>
            </div>

            <div className="price-lockup">
              <span className="price-prefix">Desde</span>
              <div className="price-row">
                <span className="price-figure mono-metric">$120</span>
                <span className="price-unit">USD / unidad (1 sola vez)</span>
              </div>
            </div>

            <p className="pricing-desc">
              Monto requerido por equipo para cubrir hardware, montaje y
              calibración inicial. Varía según capacidad (TR) y arquitectura
              (Split, Compacto, Chiller, etc).
            </p>

            <div className="pricing-guarantee-highlight">
              <div className="guarantee-icons" aria-hidden="true">
                <Zap size={16} />
                <ShieldCheck size={16} />
              </div>
              <div className="guarantee-copy">
                <strong>
                  Instalación en &lt; 45 min · Sin pérdida de garantía
                </strong>
                <span>
                  Montaje externo no invasivo sin intervenir refrigerante
                </span>
              </div>
            </div>

            <div className="pricing-checklist-block">
              <span className="checklist-heading">
                Entregables incluidos en este pago único
              </span>
              <ul className="pricing-checklist">
                {IMPLEMENTATION_INCLUDES.map((item) => (
                  <li key={item} className="checklist-item">
                    <span className="checklist-icon" aria-hidden="true">
                      <Check size={14} strokeWidth={2.75} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Conector visual "+" entre Paso 1 y Paso 2 */}
          <div className="pricing-plus-connector" aria-hidden="true">
            <div className="connector-line" />
            <div className="connector-badge" title="Se suma a">
              <Plus size={18} strokeWidth={2.75} />
            </div>
            <div className="connector-line" />
          </div>

          {/* Paso 2: Suscripción SaaS (OPEX) + Escala por volumen */}
          <div className="pricing-card pricing-card--featured">
            <div className="pricing-step-badge pricing-step-badge--teal mono-metric">
              Paso 2 · Operación continua (OPEX)
            </div>

            <div className="pricing-card-meta">
              <Cpu size={18} className="icon-teal-color" aria-hidden="true" />
              <span>Suscripción SaaS operativa · Mensual</span>
            </div>

            <div className="price-lockup">
              <span className="price-prefix">
                Cuota recurrente tras instalación · Base
              </span>
              <div className="price-row">
                <span className="price-figure mono-metric">$12</span>
                <span className="price-unit">USD / mes por unidad</span>
              </div>
            </div>

            <p className="pricing-desc">
              Se activa al concluir la puesta en marcha. Incluye monitoreo 24/7,
              control automático por ocupación, alertas tempranas y tablero
              multi-sede:
            </p>

            <div
              className="tier-table tabular-nums"
              role="table"
              aria-label="Escala de precios por volumen"
            >
              {VOLUME_TIERS.map((tier) => (
                <div
                  key={tier.range}
                  className={`tier-row ${tier.sweetSpot ? "tier-row--sweet-spot" : ""}`}
                  role="row"
                >
                  <div className="tier-range-cell" role="cell">
                    <span className="tier-range mono-metric">{tier.range}</span>
                    {tier.badgeLabel && (
                      <span className="tier-sweet-label">
                        {tier.badgeLabel}
                      </span>
                    )}
                  </div>

                  <div className="tier-discount-cell" role="cell">
                    {tier.discount ? (
                      <span className="tier-discount-badge tabular-nums">
                        {tier.discount}
                      </span>
                    ) : (
                      <span className="tier-note">{tier.note}</span>
                    )}
                  </div>

                  <strong className="tier-price mono-metric" role="cell">
                    {tier.price}
                    <span>/mes</span>
                  </strong>
                </div>
              ))}
            </div>

            {showRoiLink && (
              <div className="pricing-card-action">
                <a
                  href="#roi"
                  className="pricing-roi-link"
                  onClick={handleRoiAnchorClick}
                >
                  <span>Simular inversión inicial + ahorro mensual</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Barra de Garantía / Retorno B2B integrada */}
        {showEnterpriseBar && (
          <div className="pricing-enterprise-bar">
            <div className="enterprise-bar-copy">
              <span className="enterprise-kicker mono-metric">
                Atención Enterprise · Flotas Multi-Sede
              </span>
              <h3>¿Tu operación requiere soluciones a medida?</h3>
              <p>
                Calcula el retorno de inversión exacto considerando
                implementación inicial, ahorro energético y prevención de fallas
                según tu infraestructura.
              </p>
            </div>
            <a
              href="#contacto"
              className="btn-cta enterprise-bar-cta"
              onClick={handlePricingCtaClick}
            >
              <span>Cotizar flota personalizada</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
