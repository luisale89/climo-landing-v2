import React from "react";
import { ArrowRight, Hammer, Wrench, Cpu, ArrowUpRight } from "lucide-react";
import heroArchitectureImg from "../../assets/images/hero_hvac_architecture_1796156693624.jpg";
import { trackEvent } from "../../utils/analytics";
import "../../styles/home.css";

const OVERVIEW_LINES = [
  {
    num: "01",
    icon: Hammer,
    title: "Instalaciones HVAC",
    desc: "Diseño, montaje y puesta en marcha de cualquier capacidad.",
    href: "#servicios",
    action: "Ver alcance",
  },
  {
    num: "02",
    icon: Wrench,
    title: "Mantenimiento Integral",
    desc: "Preventivo y correctivo según calendario u horas reales.",
    href: "#servicios",
    action: "Ver planes",
  },
  {
    num: "03",
    icon: Cpu,
    title: "IoT y Telemetría",
    desc: "Hardware propio para Flotas HVAC y Climatización por Uso.",
    href: "#soluciones",
    action: "Ver soluciones",
  },
];

export default function CorporateHero() {
  return (
    <section className="corp-hero-editorial">
      <div className="corp-hero-grid-bg" aria-hidden="true" />

      <div className="container corp-hero-editorial-inner">
        <header className="corp-hero-centered">
          <div className="corp-hero-eyebrow mono-metric">
            <span className="corp-eyebrow-dot" aria-hidden="true" />
            <span>INGENIERÍA HVAC</span>
            <span aria-hidden="true">·</span>
            <span>MANTENIMIENTO</span>
            <span aria-hidden="true">·</span>
            <span>IOT INDUSTRIAL</span>
          </div>

          <h1 className="corp-hero-headline">
            El ciclo completo de tu climatización, potenciado por{" "}
            <span className="corp-hero-accent">datos en tiempo real</span>
          </h1>

          <p className="corp-hero-lead">
            Instalamos, mantenemos y monitoreamos sistemas de climatización y
            equipos de Aire Acondicionado comercial e industrial de cualquier
            capacidad. Un solo socio técnico desde la puesta en marcha hasta la
            operación continua.
          </p>

          <div className="corp-hero-cta-row">
            <a
              href="#soluciones"
              className="btn-cta corp-hero-btn-primary"
              onClick={() =>
                trackEvent("home_hero_cta_clicked", { target: "soluciones" })
              }
            >
              <span>Explorar soluciones</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="#contacto"
              className="corp-hero-btn-outline"
              onClick={() =>
                trackEvent("home_hero_cta_clicked", { target: "contacto" })
              }
            >
              <span>Hablar con un ingeniero</span>
            </a>
          </div>
        </header>

        <div className="corp-overview-banner">
          <img
            src={heroArchitectureImg}
            alt="Infraestructura comercial de climatización e ingeniería HVAC respaldada por CLIMO"
            className="corp-overview-img"
            referrerPolicy="no-referrer"
          />
          <div className="corp-overview-scrim" aria-hidden="true" />

          <div className="corp-overview-top-caption mono-metric">
            <span>CLIMO · Venezuela</span>
            <span aria-hidden="true">·</span>
            <span>Sin límite de capacidad ni tonelaje</span>
          </div>

          <div
            className="corp-overview-dock"
            role="list"
            aria-label="Las tres líneas de negocio de CLIMO"
          >
            {OVERVIEW_LINES.map((line) => {
              const IconComp = line.icon;
              return (
                <a
                  key={line.num}
                  href={line.href}
                  className="corp-overview-item"
                  role="listitem"
                  onClick={() =>
                    trackEvent("home_hero_line_clicked", { line: line.num })
                  }
                >
                  <div className="corp-overview-item-head">
                    <span className="corp-overview-icon" aria-hidden="true">
                      <IconComp size={16} />
                    </span>
                    <span className="corp-overview-num mono-metric">
                      {line.num}
                    </span>
                  </div>
                  <strong>{line.title}</strong>
                  <p>{line.desc}</p>
                  <span className="corp-overview-link">
                    <span>{line.action}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
