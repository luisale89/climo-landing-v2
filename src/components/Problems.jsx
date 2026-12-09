import React from "react";
import {
  Zap,
  CalendarSync,
  CalendarX2,
  Gauge,
  Users,
  Store,
  CloudOff,
  CircleAlert,
  Timer,
  Radar,
  ArrowDown,
} from "lucide-react";
import "../styles/problems.css";

const BRANCH_NODES = [
  { name: "Sucursal 1", temp: "18°C" },
  { name: "Sucursal 2", temp: "24°C" },
  { name: "Sucursal 3", temp: "20°C" },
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

        {/* Bento Grid Asimétrico */}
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

          {/* Tarjeta 2: Mantenimiento por calendario (Gráfico nativo VS) */}
          <article className="problem-card problem-card-graphic">
            <div className="problem-top-meta">
              <span className="problem-eyebrow eyebrow-amber">
                <CalendarSync
                  size={15}
                  className="problem-icon"
                  aria-hidden="true"
                />
                <span className="mono-metric">Visitas improductivas</span>
              </span>
            </div>
            <h3>Mantenimiento por calendario</h3>

            <div
              className="problem-visual-stage visual-vs-grid"
              role="img"
              aria-label="Comparación entre visitas fijas cada 30 días versus uso real por horas de operación"
            >
              <div className="vs-column">
                <div className="vs-icon-box" aria-hidden="true">
                  <CalendarX2 size={38} strokeWidth={1.65} />
                </div>
                <strong className="vs-title mono-metric">30 días</strong>
                <span className="vs-subtitle">(Fijo)</span>
              </div>

              <div className="vs-divider" aria-hidden="true">
                <span className="vs-divider-line" />
                <span className="vs-badge mono-metric">vs</span>
                <span className="vs-divider-line" />
              </div>

              <div className="vs-column">
                <div className="vs-icon-box vs-icon-box--navy" aria-hidden="true">
                  <Gauge size={38} strokeWidth={1.65} />
                </div>
                <strong className="vs-title">Uso real:</strong>
                <span className="vs-subtitle">Horas de operación</span>
              </div>
            </div>

            <div className="problem-impact-card">
              <strong className="impact-stat impact-stat--amber mono-metric">
                +30%
              </strong>
              <div className="impact-copy">
                <strong>Gasto en visitas innecesarias</strong>
                <span>Contratos fijos sin medir uso real</span>
              </div>
            </div>
          </article>

          {/* Tarjeta 3: Gestión local fragmentada (Diagrama nativo de desconexión) */}
          <article className="problem-card problem-card-graphic">
            <div className="problem-top-meta">
              <span className="problem-eyebrow eyebrow-amber">
                <Users size={15} className="problem-icon" aria-hidden="true" />
                <span className="mono-metric">Sin estándar corporativo</span>
              </span>
            </div>
            <h3>Gestión local fragmentada</h3>

            <div
              className="problem-visual-stage visual-topology"
              role="img"
              aria-label="Diagrama de tres sucursales operando a 18, 24 y 20 grados sin conexión con la nube central"
            >
              <div className="topology-branches">
                {BRANCH_NODES.map((branch) => (
                  <div key={branch.name} className="topology-branch-item">
                    <Store
                      size={20}
                      strokeWidth={1.7}
                      className="topology-store-icon"
                      aria-hidden="true"
                    />
                    <div className="topology-branch-meta">
                      <span>{branch.name}</span>
                      <strong className="mono-metric">{branch.temp}</strong>
                    </div>
                  </div>
                ))}
              </div>

              <svg
                className="topology-links-svg"
                viewBox="0 0 88 120"
                fill="none"
                aria-hidden="true"
              >
                <line
                  x1="2"
                  y1="20"
                  x2="78"
                  y2="54"
                  stroke="#dc2626"
                  strokeWidth="1.6"
                  strokeOpacity="0.45"
                  strokeDasharray="4 4"
                />
                <circle cx="2" cy="20" r="2.5" fill="#dc2626" fillOpacity="0.45" />

                <line
                  x1="2"
                  y1="60"
                  x2="76"
                  y2="60"
                  stroke="#dc2626"
                  strokeWidth="1.6"
                  strokeOpacity="0.45"
                  strokeDasharray="4 4"
                />
                <circle cx="2" cy="60" r="2.5" fill="#dc2626" fillOpacity="0.45" />

                <line
                  x1="2"
                  y1="100"
                  x2="78"
                  y2="66"
                  stroke="#dc2626"
                  strokeWidth="1.6"
                  strokeOpacity="0.45"
                  strokeDasharray="4 4"
                />
                <circle cx="2" cy="100" r="2.5" fill="#dc2626" fillOpacity="0.45" />
              </svg>

              <div className="topology-hub">
                <div className="topology-hub-icon" aria-hidden="true">
                  <CloudOff size={28} strokeWidth={1.7} />
                </div>
                <strong>Nube Central / Hub</strong>
                <span>Sin conexión centralizada</span>
              </div>
            </div>

            <div className="problem-impact-card">
              <strong className="impact-stat impact-stat--amber mono-metric">
                0%
              </strong>
              <div className="impact-copy">
                <strong>Visibilidad centralizada</strong>
                <span>Ajustes manuales y descontrol local</span>
              </div>
            </div>
          </article>

          {/* Tarjeta 4: Correctivos de emergencia (Gráfico nativo de pico de amperaje) */}
          <article className="problem-card problem-card-graphic">
            <div className="problem-top-meta">
              <span className="problem-eyebrow eyebrow-red">
                <CircleAlert
                  size={15}
                  className="problem-icon"
                  aria-hidden="true"
                />
                <span className="mono-metric">Paradas no planificadas</span>
              </span>
            </div>
            <h3>Correctivos de emergencia</h3>

            <div
              className="problem-visual-stage visual-telemetry-fault"
              role="img"
              aria-label="Curva de amperaje crítico provocando una falla y caída repentina a parada de operación"
            >
              <svg
                className="fault-chart-svg"
                viewBox="0 0 320 132"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="faultSpikeFill"
                    x1="0"
                    y1="16"
                    x2="0"
                    y2="112"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#dc2626" stopOpacity="0.34" />
                    <stop offset="85%" stopColor="#dc2626" stopOpacity="0.04" />
                    <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Retícula de ingeniería sutil */}
                <line x1="8" y1="28" x2="312" y2="28" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="8" y1="56" x2="312" y2="56" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="8" y1="84" x2="312" y2="84" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="8" y1="112" x2="312" y2="112" stroke="#cbd5e1" strokeWidth="1" />

                <line x1="68" y1="12" x2="68" y2="120" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="132" y1="12" x2="132" y2="120" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="196" y1="12" x2="196" y2="120" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="260" y1="12" x2="260" y2="120" stroke="#f1f5f9" strokeWidth="1" />

                {/* Área sombreada bajo la curva */}
                <path
                  d="M 8 92 L 34 92 L 42 78 L 54 96 L 68 88 L 82 94 L 96 86 L 106 54 L 116 68 L 128 24 L 140 72 L 152 62 L 166 112 L 166 112 L 8 112 Z"
                  fill="url(#faultSpikeFill)"
                />

                {/* Curva de amperaje crítico y caída a 0A */}
                <polyline
                  points="8,92 34,92 42,78 54,96 68,88 82,94 96,86 106,54 116,68 128,24 140,72 152,62 166,112 312,112"
                  stroke="#dc2626"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Punto de caída y línea guía hacia la etiqueta de parada */}
                <line
                  x1="166"
                  y1="112"
                  x2="196"
                  y2="88"
                  stroke="#94a3b8"
                  strokeWidth="1.1"
                  strokeDasharray="3 2"
                />
                <circle
                  cx="166"
                  cy="112"
                  r="4"
                  fill="#ffffff"
                  stroke="#dc2626"
                  strokeWidth="2.2"
                />
              </svg>

              <div className="fault-callout-peak">
                <strong>Amperaje crítico</strong>
                <span>(Falla)</span>
              </div>

              <div className="fault-callout-stop">
                <Timer size={16} className="fault-timer-icon" aria-hidden="true" />
                <div className="fault-stop-text">
                  <strong>Parada de</strong>
                  <span>operación</span>
                </div>
              </div>
            </div>

            <div className="problem-impact-card">
              <div className="impact-stat impact-stat--red">
                <span className="impact-stat-prefix">Hasta</span>
                <strong className="mono-metric">72h</strong>
              </div>
              <div className="impact-copy">
                <strong>de parada crítica</strong>
                <span>Fallas de compresor sin alerta temprana</span>
              </div>
            </div>
          </article>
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
