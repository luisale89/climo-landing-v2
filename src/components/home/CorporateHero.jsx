import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Wind, Building2, Wrench, ArrowUpRight } from "lucide-react";
import heroArchitectureImg from "../../assets/images/hero_hvac_architecture_1796156693624.jpg";
import { trackEvent } from "../../utils/analytics";
import "../../styles/home.css";

const OVERVIEW_PROFILES = [
  {
    num: "01",
    icon: Wind,
    title: "Gestiono una cadena multi-sede",
    desc: "Control IoT, ahorro energético y mantenimiento predictivo.",
    to: "/flotas",
    action: "Ir a Gestión de Flotas",
  },
  {
    num: "02",
    icon: Building2,
    title: "Alquilo locales comerciales",
    desc: "Cobro por uso (TR-h), mantenimiento y respaldo contractual.",
    to: "/caas",
    action: "Ir a modelo CaaS",
  },
  {
    num: "03",
    icon: Wrench,
    title: "Proyecto o mantenimiento",
    desc: "Instalaciones HVAC, puesta en marcha y servicio técnico.",
    href: "#contacto",
    action: "Hablar con un ingeniero",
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
            refrigeración comercial e industrial. Un solo socio técnico desde el
            levantamiento y la puesta en marcha hasta la operación continua
            multi-sede.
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
            aria-label="Selector rápido según tu necesidad"
          >
            {OVERVIEW_PROFILES.map((line) => {
              const IconComp = line.icon;
              const content = (
                <>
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
                </>
              );

              if (line.to) {
                return (
                  <Link
                    key={line.num}
                    to={line.to}
                    className="corp-overview-item"
                    role="listitem"
                    onClick={() =>
                      trackEvent("home_hero_profile_clicked", {
                        profile: line.num,
                        target: line.to,
                      })
                    }
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <a
                  key={line.num}
                  href={line.href}
                  className="corp-overview-item"
                  role="listitem"
                  onClick={() =>
                    trackEvent("home_hero_profile_clicked", {
                      profile: line.num,
                      target: line.href,
                    })
                  }
                >
                  {content}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
