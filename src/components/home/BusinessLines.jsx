import React from "react";
import { Hammer, Wrench, Cpu, Check } from "lucide-react";
import "../../styles/home.css";

const BUSINESS_LINES = [
  {
    id: "instalaciones",
    num: "01",
    icon: Hammer,
    tone: "navy",
    featured: false,
    badge: null,
    title: "Instalaciones HVAC Completas",
    desc: "Ejecución integral de proyectos de climatización y refrigeración comercial e industrial de cualquier tonelaje.",
    bullets: [
      "Levantamiento térmico, diseño y ductería.",
      "Instalación mecánica, frigorífica y eléctrica.",
      "Puesta en marcha y comisionamiento documentado.",
    ],
  },
  {
    id: "mantenimiento",
    num: "02",
    icon: Wrench,
    tone: "navy",
    featured: false,
    badge: null,
    title: "Mantenimiento de Todo Tipo",
    desc: "Planes preventivos, correctivos y gestión operativa para garantizar la disponibilidad y vida útil de tus activos.",
    bullets: [
      "Preventivos programados por calendario u horas reales de uso.",
      "Diagnósticos técnicos y reparaciones correctivas.",
      "Cobertura para sedes individuales o flotas multi-sede.",
    ],
  },
  {
    id: "iot",
    num: "03",
    icon: Cpu,
    tone: "teal",
    featured: true,
    badge: "Tecnología propia",
    title: "Servicios IoT y Telemetría",
    desc: "Convertimos cualquier equipo HVAC en un activo conectado, auditable y medible en tiempo real desde la nube.",
    bullets: [
      "Medición de horas de uso del sistema y compresor (TR-h), diagnóstico y rendimiento.",
      "Alertas tempranas de fallas, anomalías y mal uso operativo.",
      "Reportes automáticos, trazabilidad técnica y control de flotas.",
    ],
  },
];

export default function BusinessLines() {
  return (
    <section id="servicios" className="section-padding bg-light">
      <div className="container">
        <div className="business-header">
          <div className="section-kicker">
            <span>02</span>
            <span aria-hidden="true">·</span>
            <span>Líneas de Negocio</span>
          </div>
          <h2 className="section-title">
            Tres capacidades integradas, una sola responsabilidad
          </h2>
          <p className="section-subtitle">
            Ejecutamos la obra física, aseguramos la continuidad operativa y
            respaldamos cada equipo con nuestra propia plataforma de telemetría
            industrial.
          </p>
        </div>

        <div className="business-grid">
          {BUSINESS_LINES.map((line) => {
            const IconComp = line.icon;
            return (
              <article
                key={line.id}
                className={`business-card ${
                  line.featured ? "business-card--featured" : ""
                }`}
              >
                <div className="business-card-top">
                  <span
                    className={`business-icon business-icon--${line.tone}`}
                    aria-hidden="true"
                  >
                    <IconComp size={20} />
                  </span>
                  {line.badge ? (
                    <span className="business-badge mono-metric">
                      {line.badge}
                    </span>
                  ) : (
                    <span className="business-num mono-metric">{line.num}</span>
                  )}
                </div>

                <h3>{line.title}</h3>
                <p className="business-desc">{line.desc}</p>

                <ul className="business-list">
                  {line.bullets.map((bullet) => (
                    <li key={bullet}>
                      <Check
                        size={16}
                        className="check-icon"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
