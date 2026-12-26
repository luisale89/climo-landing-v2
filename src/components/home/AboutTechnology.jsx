import React, { useState } from "react";
import {
  Target,
  Compass,
  ShieldCheck,
  FileCheck2,
  Activity,
  Cpu,
  ChevronLeft,
  ChevronRight,
  Hammer,
  Wrench,
  Layers,
} from "lucide-react";
import "../../styles/home.css";

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    tone: "navy",
    title: "Rigor técnico",
    desc: "Cada instalación, diagnóstico y mantenimiento se ejecuta bajo norma y criterio de ingeniería.",
  },
  {
    icon: FileCheck2,
    tone: "teal",
    title: "Transparencia con datos",
    desc: "Medimos antes de opinar para respaldar cada recomendación y reporte con evidencia objetiva.",
  },
  {
    icon: Activity,
    tone: "navy",
    title: "Continuidad operativa",
    desc: "Protegemos la disponibilidad de tus equipos para que la operación comercial nunca se detenga.",
  },
  {
    icon: Cpu,
    tone: "purple",
    title: "Innovación aplicada",
    desc: "Desarrollamos tecnología propia orientada a resolver problemas reales en campo, no moda técnica.",
  },
];

const FIELD_SLIDES = [
  {
    id: "instalaciones",
    num: "01",
    category: "Proyectos de Instalación HVAC",
    title: "Montaje, ductería y comisionamiento bajo norma",
    desc: "Ejecutamos levantamiento térmico, instalación mecánica y eléctrica, y entrega documentada para locales, oficinas y plantas comerciales.",
    icon: Hammer,
    tone: "navy",
    badge: "Obra documentada",
  },
  {
    id: "iot",
    num: "02",
    category: "Implementaciones IoT y Telemetría",
    title: "Sensado industrial no invasivo e integración Edge",
    desc: "Instalamos pinzas amperimétricas CT, sensores térmicos y radar de presencia en menos de 45 minutos sin intervenir circuitos internos.",
    icon: Cpu,
    tone: "teal",
    badge: "Hardware propio",
  },
  {
    id: "mantenimiento",
    num: "03",
    category: "Mantenimiento y Operación en Campo",
    title: "Cuadrillas técnicas en atención preventiva y correctiva",
    desc: "Programamos intervenciones según horas efectivas de compresor y atendemos desviaciones con trazabilidad técnica en cada visita.",
    icon: Wrench,
    tone: "purple",
    badge: "Por condición real",
  },
  {
    id: "capacidad",
    num: "04",
    category: "Sistemas Comerciales e Industriales",
    title: "Desde equipos split hasta unidades paquete y chillers",
    desc: "Una misma plataforma técnica y de telemetría para proteger activos térmicos ligeros, medianos y de gran tonelaje en múltiples sedes.",
    icon: Layers,
    tone: "navy",
    badge: "Multi-sede",
  },
];

export default function AboutTechnology() {
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = FIELD_SLIDES.length;

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section id="nosotros" className="nosotros-section bg-light">
      <div className="container">
        {/* 1. Título e introducción corporativa */}
        <header className="corp-about-header">
          <div className="section-kicker">
            <span>01</span>
            <span aria-hidden="true">·</span>
            <span>Nosotros</span>
          </div>

          <h2 className="section-title">
            Ingeniería real en campo + desarrollo tecnológico propio
          </h2>

          <p className="nosotros-lead">
            En CLIMO no somos solo una empresa de software ni solo un
            contratista tradicional. Combinamos experiencia práctica en
            ingeniería eléctrica, climatización comercial y desarrollo IoT para
            acompañar a cada cliente con soluciones sólidas, medibles y
            adaptadas a su operación.
          </p>
        </header>

        {/* 2. Valores CLIMO */}
        <div className="corp-values-block">
          <div className="corp-values-header">
            <span className="corp-values-label mono-metric">Valores CLIMO</span>
            <h3>Principios que guían cada proyecto</h3>
          </div>

          <div className="corp-values-grid" role="list">
            {CORE_VALUES.map((val) => {
              const IconComp = val.icon;
              return (
                <article
                  key={val.title}
                  className="corp-value-card"
                  role="listitem"
                >
                  <span
                    className={`about-pillar-icon about-pillar-icon--${val.tone}`}
                    aria-hidden="true"
                  >
                    <IconComp size={18} />
                  </span>
                  <h4>{val.title}</h4>
                  <p>{val.desc}</p>
                </article>
              );
            })}
          </div>
        </div>

        {/* 3. Misión y Visión */}
        <div className="corp-mv-grid">
          <article className="corp-mv-card corp-mv-card--mission">
            <div className="corp-mv-head">
              <span
                className="about-pillar-icon about-pillar-icon--navy"
                aria-hidden="true"
              >
                <Target size={18} />
              </span>
              <span className="corp-mv-kicker mono-metric">Misión</span>
            </div>
            <h3>Proteger activos térmicos con ingeniería y datos</h3>
            <p>
              Acompañar a empresas, comercios y propietarios inmobiliarios en
              todo el ciclo de vida de sus sistemas de climatización y
              refrigeración, integrando instalación confiable, mantenimiento
              preventivo y telemetría propia para extender la vida útil de cada
              equipo.
            </p>
          </article>

          <article className="corp-mv-card corp-mv-card--vision">
            <div className="corp-mv-head">
              <span
                className="about-pillar-icon about-pillar-icon--teal"
                aria-hidden="true"
              >
                <Compass size={18} />
              </span>
              <span className="corp-mv-kicker mono-metric">Visión</span>
            </div>
            <h3>Ser el estándar regional en gestión inteligente HVAC</h3>
            <p>
              Consolidar a CLIMO como el referente en Venezuela y Latinoamérica
              en operación térmica basada en evidencia, transformando equipos de
              climatización tradicionales en infraestructuras conectadas,
              eficientes y auditables.
            </p>
          </article>
        </div>
      </div>

      {/* 4. Equipo y operación en campo — Carrusel 100% ancho */}
      <div
        className="corp-gallery-wrapper"
        role="region"
        aria-roledescription="carousel"
        aria-label="Galería de proyectos, implementaciones IoT y operación en campo"
      >
        <div className="container corp-gallery-topbar">
          <div>
            <span className="corp-values-label mono-metric">
              Equipo y operación en campo
            </span>
            <h3 className="corp-gallery-title">
              Proyectos, implementaciones IoT y despliegue técnico
            </h3>
          </div>

          <div className="corp-gallery-controls">
            <span className="corp-gallery-counter mono-metric" aria-live="polite">
              {String(activeSlide + 1).padStart(2, "0")} /{" "}
              {String(totalSlides).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="corp-carousel-btn"
              onClick={handlePrev}
              aria-label="Diapositiva anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="corp-carousel-btn"
              onClick={handleNext}
              aria-label="Siguiente diapositiva"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="corp-carousel-viewport">
          <div
            className="corp-carousel-track"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {FIELD_SLIDES.map((slide, index) => {
              const IconComp = slide.icon;
              return (
                <div
                  key={slide.id}
                  className={`corp-carousel-slide corp-carousel-slide--${slide.tone}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} de ${totalSlides}: ${slide.category}`}
                >
                  <div className="corp-slide-blueprint" aria-hidden="true" />
                  <div className="container corp-slide-inner">
                    <div className="corp-slide-placeholder-box">
                      <div className="corp-slide-icons">
                        <span className="corp-slide-icon-main" aria-hidden="true">
                          <IconComp size={24} />
                        </span>
                        <span className="corp-slide-camera-chip mono-metric">
                          <span>{slide.badge}</span>
                        </span>
                      </div>

                      <span className="corp-slide-kicker mono-metric">
                        {slide.num} · {slide.category}
                      </span>
                      <h4>{slide.title}</h4>
                      <p>{slide.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="container corp-carousel-dots" role="tablist" aria-label="Seleccionar imagen">
          {FIELD_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={index === activeSlide}
              aria-label={`Ver ${slide.category}`}
              className={`corp-carousel-dot ${
                index === activeSlide ? "active" : ""
              }`}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
