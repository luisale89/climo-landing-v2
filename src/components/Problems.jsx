import React from "react";
import {
  Zap,
  CalendarSync,
  Users,
  CircleAlert,
  Timer,
  Radar,
  ArrowDown,
} from "lucide-react";
import "../styles/problems.css";

const PAIN_METRICS = [
  {
    icon: CalendarSync,
    tone: "amber",
    eyebrow: "Visitas improductivas",
    title: "Mantenimiento por calendario",
    metric: "+30%",
    metricTone: "amber",
    metricLabel: "Gasto en visitas innecesarias",
    desc: "Contratos fijos cada 30 días sin medir las horas efectivas de uso ni la condición real del equipo.",
  },
  {
    icon: Users,
    tone: "amber",
    eyebrow: "Sin estándar corporativo",
    title: "Gestión local fragmentada",
    metric: "0%",
    metricTone: "amber",
    metricLabel: "Visibilidad centralizada",
    desc: "Cada sucursal opera a temperaturas distintas con ajustes manuales y sin supervisión remota desde gerencia.",
  },
  {
    icon: CircleAlert,
    tone: "red",
    eyebrow: "Paradas no planificadas",
    title: "Correctivos de emergencia",
    metricPrefix: "Hasta",
    metric: "72h",
    metricTone: "red",
    metricLabel: "de parada crítica por falla",
    desc: "Desviaciones de corriente y desgaste de compresores detectados cuando el local ya perdió confort.",
  },
];

export default function Problems() {
  return (
    <section className="section-padding bg-subtle">
      <div className="container">
        {/* Cabecera editorial */}
        <div className="problems-header">
          <div className="section-kicker danger-kicker">
            <span>01</span>
            <span aria-hidden="true">·</span>
            <span>Diagnóstico Operativo</span>
          </div>
          <h2 className="section-title">
            El costo invisible de gestionar la climatización a ciegas
          </h2>
          <p className="section-subtitle">
            Las redes comerciales con múltiples sedes pierden capital todos los
            meses por equipos trabajando a máxima carga sin demanda real,
            mantenimientos por calendario y fallas detectadas demasiado tarde.
          </p>
        </div>

        {/* Bento limpio: 1 gráfico principal + 3 tarjetas de impacto escaneables */}
        <div className="problems-bento">
          {/* Tarjeta destacada 3 columnas */}
          <article className="problem-card problem-card-marquee">
            <div className="problem-marquee-copy">
              <div className="problem-top-meta">
                <span className="problem-eyebrow eyebrow-red">
                  <Zap size={15} className="problem-icon" aria-hidden="true" />
                  <span className="mono-metric">
                    Hasta 24% de sobrecosto eléctrico
                  </span>
                </span>
              </div>
              <h3>Desperdicio energético en espacios desatendidos</h3>
              <p>
                Equipos operando al 100% de su capacidad fuera de horario
                comercial o en baja afluencia disparan la factura eléctrica y
                aceleran el desgaste mecánico sin aportar confort.
              </p>
            </div>

            <div className="problem-comparison-box">
              <div className="comparison-row">
                <div className="comparison-labels">
                  <span>Sin gestión (Setpoints fijos)</span>
                  <strong className="mono-metric">100% consumo base</strong>
                </div>
                <div className="comparison-track">
                  <div
                    className="comparison-bar bar-waste"
                    style={{ width: "100%" }}
                  />
                </div>
              </div>

              <div className="comparison-row">
                <div className="comparison-labels">
                  <span>Automatización CLIMO</span>
                  <strong className="mono-metric text-climo-green">
                    -24% consumo kWh
                  </strong>
                </div>
                <div
                  className="comparison-track comparison-track--split"
                  aria-label="76% consumo optimizado y 24% ahorro recuperado"
                >
                  <div
                    className="comparison-bar bar-climo"
                    style={{ width: "76%" }}
                  />
                  <div
                    className="comparison-savings-zone"
                    style={{ width: "24%" }}
                  />
                </div>
                <div className="comparison-savings-caption">
                  <span className="mono-metric">76% consumo real</span>
                  <span className="savings-tag mono-metric">
                    Ahorro recuperado (24%)
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* 3 tarjetas tipográficas de impacto (ligeras y escaneables) */}
          {PAIN_METRICS.map((item) => {
            const IconComp = item.icon;
            return (
              <article
                key={item.title}
                className="problem-card problem-card-stat"
              >
                <div className="problem-top-meta">
                  <span className={`problem-eyebrow eyebrow-${item.tone}`}>
                    <IconComp
                      size={15}
                      className="problem-icon"
                      aria-hidden="true"
                    />
                    <span className="mono-metric">{item.eyebrow}</span>
                  </span>
                </div>

                <h3>{item.title}</h3>

                <div className="problem-big-stat">
                  <div
                    className={`impact-stat impact-stat--${item.metricTone}`}
                  >
                    {item.metricPrefix && (
                      <span className="impact-stat-prefix">
                        {item.metricPrefix}
                      </span>
                    )}
                    <strong className="mono-metric">{item.metric}</strong>
                  </div>
                  <span className="problem-big-stat-label">
                    {item.metricLabel}
                  </span>
                </div>

                <p className="problem-stat-desc">{item.desc}</p>
              </article>
            );
          })}
        </div>

        {/* Preámbulo de transición hacia la solución IoT */}
        <div className="problems-bridge">
          <div className="problems-preamble-card">
            <div className="preamble-copy">
              <span className="preamble-kicker mono-metric">
                SOLUCIÓN NO INVASIVA · FLOTA EXISTENTE
              </span>
              <h3>
                Dejar de operar a ciegas no requiere cambiar sus equipos
                actuales
              </h3>
              <p>
                Telemetría externa, control por ocupación y diagnóstico
                predictivo en menos de 45 min por unidad.
              </p>

              <div className="preamble-proof-strip">
                <div className="preamble-proof-badge">
                  <Timer size={14} className="proof-icon" aria-hidden="true" />
                  <strong className="mono-metric">&lt; 45 min</strong>
                  <span>Montaje rápido</span>
                </div>
                <div className="preamble-proof-badge">
                  <Zap size={14} className="proof-icon" aria-hidden="true" />
                  <strong className="mono-metric">0%</strong>
                  <span>Intervención interna</span>
                </div>
                <div className="preamble-proof-badge">
                  <Radar size={14} className="proof-icon" aria-hidden="true" />
                  <strong className="mono-metric">Radar + CT</strong>
                  <span>Sin detener operación</span>
                </div>
              </div>
            </div>
            <a href="#tecnologia" className="btn-cta preamble-cta">
              <span>Conocer la arquitectura IoT</span>
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
