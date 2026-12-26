import React, { useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Gauge,
  PiggyBank,
  ReceiptText,
  ShieldCheck,
  Zap,
  Building2,
} from "lucide-react";
import { trackEvent } from "../../utils/analytics";
import "../../styles/caas.css";

const SAMPLE_LOCALES = [
  {
    id: "local-12",
    tabLabel: "Local #12",
    title: "Local #12 · Comercio Retail",
    equipment: "Unidad paquete · Medición continua TR-h",
    status: "Al día",
    statusTone: "ok",
    usage: "4.820 TR-h",
    usageSub: "Horas efectivas del compresor en el mes",
    billing: "Día 1",
    billingSub: "Piso mínimo + consumo real al inquilino",
    electrical: "Estable · Sin eventos",
    electricalSub: "Sin eventos en la red eléctrica · Rendimiento nominal",
    healthPct: 96,
    healthText: "96% · Preventivo ejecutado según horas de uso",
    footer: "Fondo de reserva activo · Sin disputas pendientes",
  },
  {
    id: "local-04",
    tabLabel: "Local #04",
    title: "Local #04 · Farmacia",
    equipment: "Climatización + Refrigeración comercial",
    status: "Al día",
    statusTone: "ok",
    usage: "6.140 TR-h",
    usageSub: "Facturación separada del canon de alquiler",
    billing: "Día 1",
    billingSub: "Reporte transparente enviado al inquilino",
    electrical: "Estable · Sin eventos",
    electricalSub: "Diagnóstico y rendimiento operativo al día",
    healthPct: 94,
    healthText: "94% · Próxima limpieza programada por uso",
    footer: "Activo protegido · Trazabilidad completa al propietario",
  },
  {
    id: "local-08",
    tabLabel: "Local #08",
    title: "Local #08 · Gastronomía",
    equipment: "Equipos comerciales · Alta carga térmica",
    status: "Revisión",
    statusTone: "review",
    usage: "7.390 TR-h",
    usageSub: "Mayor demanda horaria detectada",
    billing: "Día 1",
    billingSub: "Aviso preventivo de pico de consumo",
    electrical: "2 eventos de red eléctrica",
    electricalSub: "Alertas registradas para respaldo técnico",
    healthPct: 82,
    healthText: "82% · Orden preventiva emitida automáticamente",
    footer: "Respaldo documental listo para propietario e inquilino",
  },
];

const CAAS_HIGHLIGHTS = [
  {
    label: "Cobro transparente",
    detail: "Reporte mensual por uso real (TR-h)",
  },
  {
    label: "Sin límite de capacidad",
    detail: "Compatible con cualquier tonelaje",
  },
  {
    label: "Respaldo legal",
    detail: "Anexo técnico y acta de entrega",
  },
];

export default function CaasHero() {
  const [selectedId, setSelectedId] = useState(SAMPLE_LOCALES[0].id);
  const locale =
    SAMPLE_LOCALES.find((item) => item.id === selectedId) || SAMPLE_LOCALES[0];

  return (
    <section className="caas-hero-split">
      <div className="caas-hero-accent-bar" aria-hidden="true" />
      <div className="caas-hero-mesh" aria-hidden="true" />

      <div className="container caas-hero-split-inner">
        {/* Columna izquierda: Propuesta editorial CaaS sobre fondo lavanda claro */}
        <div className="caas-hero-copy-light">
          <div className="caas-kicker-light mono-metric">
            <span className="caas-kicker-dot" aria-hidden="true" />
            <span>CLIMO CaaS</span>
            <span aria-hidden="true">·</span>
            <span>Climatización Administrada por Uso</span>
          </div>

          <h1 className="caas-hero-title-light">
            Convierte los equipos de tus locales en{" "}
            <span className="caas-accent-purple">
              activos protegidos, rentables y libres de disputas
            </span>
          </h1>

          <p className="caas-hero-subtitle-light">
            Conserva la propiedad de tus equipos de climatización y
            refrigeración. Nosotros instalamos telemetría IoT de precisión,
            cobramos directamente al inquilino por su uso real y ejecutamos el
            mantenimiento de forma automática.
          </p>

          <div className="caas-highlights-strip">
            {CAAS_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="caas-highlight-item">
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </div>
            ))}
          </div>

          <div className="caas-hero-actions">
            <a
              href="#contacto"
              className="btn-cta caas-btn-plum"
              onClick={() =>
                trackEvent("caas_hero_cta_clicked", { action: "piloto" })
              }
            >
              <span>Iniciar piloto de 6 meses</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="#como-funciona"
              className="caas-btn-outline-light"
              onClick={() =>
                trackEvent("caas_hero_cta_clicked", { action: "como_funciona" })
              }
            >
              <span>Ver cómo funciona</span>
            </a>
          </div>

          <div className="caas-pilot-note-light">
            <CalendarCheck size={16} aria-hidden="true" />
            <span>
              Sin alterar tu cobranza actual · Modalidad de cobro configurable
            </span>
          </div>
        </div>

        {/* Columna derecha: Panel plum interactivo de liquidación por local */}
        <div className="caas-showcase-frame">
          <div className="caas-showcase-label mono-metric">
            <Building2 size={14} aria-hidden="true" />
            <span>Simulador referencial · Locales en alquiler</span>
          </div>

          <div className="billing-card">
            <div
              className="billing-tabs"
              role="tablist"
              aria-label="Ejemplos de locales administrados por uso"
            >
              {SAMPLE_LOCALES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === locale.id}
                  className={`billing-tab-btn ${
                    item.id === locale.id ? "active" : ""
                  }`}
                  onClick={() => setSelectedId(item.id)}
                >
                  {item.tabLabel}
                </button>
              ))}
            </div>

            <div className="billing-head">
              <div>
                <h3>{locale.title}</h3>
                <span className="billing-head-sub">{locale.equipment}</span>
              </div>
              <span
                className={`billing-status billing-status--${locale.statusTone}`}
              >
                <CheckCircle2 size={13} aria-hidden="true" />
                <span>{locale.status}</span>
              </span>
            </div>

            <div className="billing-grid">
              <div className="billing-metric">
                <div className="billing-metric-label">
                  <Gauge size={14} className="icon-teal" aria-hidden="true" />
                  <span>Consumo del mes</span>
                </div>
                <div className="billing-metric-val billing-metric-val--teal mono-metric">
                  {locale.usage}
                </div>
                <span className="billing-metric-sub">{locale.usageSub}</span>
              </div>

              <div className="billing-metric">
                <div className="billing-metric-label">
                  <ReceiptText
                    size={14}
                    className="icon-navy"
                    aria-hidden="true"
                  />
                  <span>Facturación directa</span>
                </div>
                <div className="billing-metric-val mono-metric">
                  {locale.billing}
                </div>
                <span className="billing-metric-sub">{locale.billingSub}</span>
              </div>

              <div className="billing-metric billing-metric--wide">
                <div className="billing-metric-label">
                  <Zap size={14} className="icon-purple" aria-hidden="true" />
                  <span>Estado de red eléctrica y respaldo</span>
                </div>
                <div className="billing-metric-val billing-metric-val--purple mono-metric">
                  {locale.electrical}
                </div>
                <span className="billing-metric-sub">
                  {locale.electricalSub}
                </span>
              </div>
            </div>

            <div className="billing-health">
              <div className="billing-health-head">
                <span>Salud operativa del activo</span>
                <strong className="mono-metric">{locale.healthPct}%</strong>
              </div>
              <div className="billing-track">
                <div
                  className="billing-fill"
                  style={{ width: `${locale.healthPct}%` }}
                />
              </div>
              <p className="billing-health-note">{locale.healthText}</p>
            </div>

            <div className="billing-foot">
              {locale.statusTone === "ok" ? (
                <PiggyBank size={16} aria-hidden="true" />
              ) : (
                <ShieldCheck size={16} aria-hidden="true" />
              )}
              <span>{locale.footer}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
