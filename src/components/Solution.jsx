import React, { useState } from "react";
import {
  Zap,
  Thermometer,
  Users,
  Wrench,
  TrendingUp,
  Bell,
  Cpu,
  WifiOff,
  Gauge,
  Timer,
} from "lucide-react";
import iotHardwareImg from "../assets/images/iot_sensor_hardware_1796156694157.jpg";
import "../styles/solution.css";

const LOAD_PRESETS = [
  {
    id: "low",
    label: "Baja Afluencia",
    loadPct: 48,
    setpoint: "24.5 °C",
    modeLabel: "Modo ECO / Ahorro activo",
    modeTone: "eco",
    statusChip: "Ahorro dinámico activo (24%)",
    markerX: 38,
    markerY: 42,
    curvePath: "M 6 50 Q 48 44, 72 34 T 126 48",
    areaPath: "M 6 50 Q 48 44, 72 34 T 126 48 L 126 56 L 6 56 Z",
  },
  {
    id: "medium",
    label: "Operación Media",
    loadPct: 73,
    setpoint: "23.0 °C",
    modeLabel: "Modo Balance / Rotación",
    modeTone: "balance",
    statusChip: "Modulación equilibrada entre unidades",
    markerX: 66,
    markerY: 26,
    curvePath: "M 6 50 Q 42 40, 68 24 T 126 46",
    areaPath: "M 6 50 Q 42 40, 68 24 T 126 46 L 126 56 L 6 56 Z",
  },
  {
    id: "peak",
    label: "Hora Pico",
    loadPct: 96,
    setpoint: "21.5 °C",
    modeLabel: "Modo Confort / Demanda",
    modeTone: "peak",
    statusChip: "Capacidad sincronizada sin pérdidas",
    markerX: 88,
    markerY: 16,
    curvePath: "M 6 50 Q 46 38, 84 16 T 126 44",
    areaPath: "M 6 50 Q 46 38, 84 16 T 126 44 L 126 56 L 6 56 Z",
  },
];

export default function Solution() {
  const [presetId, setPresetId] = useState("peak");
  const activePreset =
    LOAD_PRESETS.find((item) => item.id === presetId) || LOAD_PRESETS[2];

  return (
    <section id="tecnologia" className="section-padding bg-light">
      <div className="container">
        <div className="solution-header">
          <div className="section-kicker">
            <span>02</span>
            <span aria-hidden="true">·</span>
            <span>Tecnología CLIMO IoT</span>
          </div>
          <h2 className="section-title">
            Inteligencia operativa ajustada a la demanda térmica real
          </h2>
          <p className="section-subtitle">
            Sensores eléctricos, térmicos y de ocupación por radar se instalan
            en minutos sin intervenir circuitos internos ni anular garantías de
            fábrica.
          </p>
        </div>

        {/* Bloque Principal: Hardware + Arquitectura en 3 pasos */}
        <div className="solution-layout">
          {/* Columna Izquierda: Hardware IoT + Resiliencia Edge + Specs */}
          <div className="hardware-showcase-card">
            <figure className="hardware-media-block">
              <div className="hardware-image-frame">
                <img
                  src={iotHardwareImg}
                  alt="Módulo gateway IoT CLIMO y sensor de corriente no invasivo instalado junto a tuberías HVAC"
                  className="hardware-image"
                  referrerPolicy="no-referrer"
                />
                <div className="hardware-fallback" aria-hidden="true">
                  <Cpu size={32} />
                  <span>Hardware IoT CLIMO</span>
                </div>
              </div>
              <figcaption className="hardware-caption mono-metric">
                <span>Nodo Edge + Sensores de campo</span>
                <span aria-hidden="true">·</span>
                <span>Montaje externo</span>
              </figcaption>
            </figure>

            <div className="hardware-specs-body">
              <h3>Arquitectura Edge + Nube</h3>
              <p>
                El nodo local procesa variables en tiempo real y ejecuta reglas
                térmicas en sitio con continuidad operativa completa frente a
                caídas de conectividad.
              </p>

              <div className="edge-resilience-box">
                <WifiOff size={16} className="icon-teal" aria-hidden="true" />
                <div className="edge-resilience-copy">
                  <strong>Resiliencia ante cortes de red</strong>
                  <span>
                    Buffer local y control autónomo con reconexión automática
                  </span>
                </div>
              </div>

              <dl className="hardware-spec-list">
                <div className="hardware-spec-row">
                  <dt>Medición eléctrica</dt>
                  <dd className="mono-metric">Pinza CT no invasiva</dd>
                </div>
                <div className="hardware-spec-row">
                  <dt>Presencia comercial</dt>
                  <dd className="mono-metric">Radar mmWave sin cámaras</dd>
                </div>
                <div className="hardware-spec-row">
                  <dt>Continuidad Edge</dt>
                  <dd className="mono-metric">Operación offline + buffer</dd>
                </div>
                <div className="hardware-spec-row">
                  <dt>Tiempo de montaje</dt>
                  <dd className="mono-metric">&lt; 45 min por unidad</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Columna Derecha: Flujo operativo de 3 etapas */}
          <div className="pipeline-stack">
            {/* Paso 01: Sensado con micro-gráficos nativos */}
            <div className="pipeline-step pipeline-step--sensing">
              <div className="pipeline-step-num mono-metric">01</div>
              <div className="pipeline-step-content">
                <span className="pipeline-step-kicker mono-metric">
                  Paso 01 · Sensado
                </span>
                <h3>Medición continua no invasiva</h3>
                <p>
                  Captura en tiempo real sin intervenir circuitos ni anular
                  garantías.
                </p>

                <div className="sensing-cards-grid">
                  {/* Card 1A: Corriente (CT) */}
                  <div className="sensing-mini-card">
                    <div className="mini-card-head">
                      <Zap size={13} className="icon-amber" aria-hidden="true" />
                      <span>Corriente (CT)</span>
                    </div>
                    <div className="mini-card-visual-row">
                      <div className="mini-card-value-col">
                        <strong className="mono-metric">11.4 A</strong>
                        <span>No invasiva</span>
                      </div>
                      <svg
                        className="sensing-wave-svg"
                        viewBox="0 0 68 34"
                        fill="none"
                        role="img"
                        aria-label="Señal de corriente continua no invasiva"
                      >
                        <line
                          x1="2"
                          y1="17"
                          x2="66"
                          y2="17"
                          stroke="#e2e8f0"
                          strokeWidth="1"
                          strokeDasharray="2 2"
                        />
                        <path
                          d="M 2 22 C 8 6, 14 6, 20 18 C 25 28, 30 28, 35 15 C 40 4, 46 4, 51 17 C 56 27, 61 25, 66 13"
                          stroke="#0f8b87"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Card 1B: Delta Térmico */}
                  <div className="sensing-mini-card">
                    <div className="mini-card-head">
                      <Thermometer
                        size={13}
                        className="icon-red"
                        aria-hidden="true"
                      />
                      <span>Delta Térmico</span>
                    </div>
                    <div className="mini-card-visual-row">
                      <div className="mini-card-value-col">
                        <strong className="mono-metric">11.2 °C</strong>
                        <span>Inyección vs Retorno</span>
                      </div>
                      <div
                        className="delta-bars-visual"
                        aria-hidden="true"
                        title="Temperatura de inyección frente a retorno"
                      >
                        <div className="delta-bar-col">
                          <span className="delta-bar-fill delta-bar--cold" />
                        </div>
                        <div className="delta-bar-col">
                          <span className="delta-bar-fill delta-bar--warm" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 1C: Ocupación Radar */}
                  <div className="sensing-mini-card">
                    <div className="mini-card-head">
                      <Users size={13} className="icon-navy" aria-hidden="true" />
                      <span>Ocupación Radar</span>
                    </div>
                    <div className="mini-card-visual-row">
                      <div className="mini-card-value-col">
                        <strong className="mono-metric">38%</strong>
                        <span>Radar sin cámaras</span>
                      </div>
                      <svg
                        className="sensing-radar-svg"
                        viewBox="0 0 60 36"
                        fill="none"
                        role="img"
                        aria-label="Barrido de presencia radar mmWave"
                      >
                        <path
                          d="M 8 32 L 30 6 L 52 32 Z"
                          fill="#0f8b87"
                          fillOpacity="0.14"
                        />
                        <path
                          d="M 18 26 A 14 14 0 0 1 42 26"
                          stroke="#94a3b8"
                          strokeWidth="1.2"
                          strokeOpacity="0.55"
                        />
                        <path
                          d="M 12 20 A 22 22 0 0 1 48 20"
                          stroke="#0f8b87"
                          strokeWidth="1.35"
                          strokeOpacity="0.7"
                        />
                        <circle cx="30" cy="31" r="2.5" fill="#0e4276" />
                        <circle cx="37" cy="18" r="2.2" fill="#0f8b87" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Paso 02: Control con simulador y gráfico dinámico */}
            <div className="pipeline-step pipeline-step-interactive">
              <div className="pipeline-step-num mono-metric">02</div>
              <div className="pipeline-step-content">
                <span className="pipeline-step-kicker mono-metric">
                  Paso 02 · Control
                </span>
                <h3>Núcleo de control dinámico</h3>
                <p>
                  Ajuste automático de consigna y carga según ocupación real.
                </p>

                <div
                  className="simulation-tabs"
                  role="tablist"
                  aria-label="Simulador de carga térmica"
                >
                  {LOAD_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      role="tab"
                      aria-selected={preset.id === activePreset.id}
                      className={`sim-tab-btn ${preset.id === activePreset.id ? "active" : ""}`}
                      onClick={() => setPresetId(preset.id)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div className="simulation-readout simulation-readout-grid">
                  {/* Columna izquierda: Indicadores y barra modulada */}
                  <div className="sim-readout-main">
                    <div className="sim-readout-top">
                      <span>Carga asignada al equipo</span>
                      <span
                        className={`sim-mode-tag sim-mode-tag--${activePreset.modeTone}`}
                      >
                        {activePreset.modeLabel}
                      </span>
                    </div>

                    <div className="sim-values">
                      <strong className="mono-metric">
                        {activePreset.loadPct}%
                      </strong>
                      <span aria-hidden="true">·</span>
                      <span className="mono-metric">
                        Consigna: {activePreset.setpoint}
                      </span>
                    </div>

                    <div className="widget-bar-wrap">
                      <div className="widget-bar">
                        <div
                          className={`widget-fill widget-fill--${activePreset.modeTone}`}
                          style={{ width: `${activePreset.loadPct}%` }}
                        />
                      </div>
                    </div>

                    <p className="sim-note">
                      <Gauge size={13} aria-hidden="true" />
                      <span>{activePreset.statusChip}</span>
                    </p>
                  </div>

                  {/* Columna derecha: Curva Demanda vs Carga */}
                  <div className="sim-curve-panel">
                    <div className="sim-curve-legend">
                      <span>
                        <i className="legend-dot legend-dot--navy" />
                        Demanda
                      </span>
                      <span>
                        <i className="legend-dot legend-dot--teal" />
                        Carga
                      </span>
                    </div>
                    <svg
                      className="sim-curve-svg"
                      viewBox="0 0 132 60"
                      fill="none"
                      role="img"
                      aria-label="Curva de modulación entre demanda térmica y carga asignada"
                    >
                      <defs>
                        <linearGradient
                          id="simCurveGrad"
                          x1="0"
                          y1="14"
                          x2="0"
                          y2="56"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop
                            offset="0%"
                            stopColor="#0f8b87"
                            stopOpacity="0.22"
                          />
                          <stop
                            offset="100%"
                            stopColor="#0f8b87"
                            stopOpacity="0.02"
                          />
                        </linearGradient>
                      </defs>
                      <line
                        x1="4"
                        y1="56"
                        x2="128"
                        y2="56"
                        stroke="#cbd5e1"
                        strokeWidth="1"
                      />
                      <path d={activePreset.areaPath} fill="url(#simCurveGrad)" />
                      <path
                        d="M 6 50 Q 44 42, 74 22 T 126 46"
                        stroke="#0e4276"
                        strokeWidth="1.4"
                        strokeDasharray="3 3"
                        strokeOpacity="0.45"
                      />
                      <path
                        d={activePreset.curvePath}
                        stroke="#0f8b87"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                      <line
                        x1={activePreset.markerX}
                        y1={activePreset.markerY}
                        x2={activePreset.markerX}
                        y2="56"
                        stroke="#94a3b8"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                      <circle
                        cx={activePreset.markerX}
                        cy={activePreset.markerY}
                        r="3.8"
                        fill="#0f8b87"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <div className="sim-curve-axis">
                      <span>Demanda</span>
                      <span>Carga</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Paso 03: Diagnóstico y salud predictiva */}
            <div className="pipeline-step pipeline-step--diagnostic">
              <div className="pipeline-step-num mono-metric">03</div>
              <div className="pipeline-step-content">
                <span className="pipeline-step-kicker mono-metric">
                  Paso 03 · Diagnóstico
                </span>
                <h3>Analítica de salud y despacho técnico</h3>
                <p>
                  Reemplaza visitas periódicas por despacho preventivo según
                  condición real.
                </p>

                <div className="diagnostic-bento">
                  {/* Tarjeta izquierda: Tendencia de eficiencia */}
                  <div className="diag-card diag-card--trend">
                    <div className="mini-card-head">
                      <TrendingUp
                        size={13}
                        className="icon-teal"
                        aria-hidden="true"
                      />
                      <span>Tendencia de eficiencia</span>
                    </div>

                    <svg
                      className="diag-trend-svg"
                      viewBox="0 0 116 48"
                      fill="none"
                      role="img"
                      aria-label="Tendencia ascendente de eficiencia al 98%"
                    >
                      <defs>
                        <linearGradient
                          id="diagTrendFill"
                          x1="0"
                          y1="8"
                          x2="0"
                          y2="46"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop
                            offset="0%"
                            stopColor="#0f8b87"
                            stopOpacity="0.22"
                          />
                          <stop
                            offset="100%"
                            stopColor="#0f8b87"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 4 38 L 28 36 L 52 24 L 78 26 L 106 10 L 106 46 L 4 46 Z"
                        fill="url(#diagTrendFill)"
                      />
                      <polyline
                        points="4,38 28,36 52,24 78,26 106,10"
                        stroke="#0f8b87"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="106"
                        cy="10"
                        r="3.2"
                        fill="#0f8b87"
                        stroke="#ffffff"
                        strokeWidth="1.4"
                      />
                    </svg>

                    <div className="diag-trend-foot">
                      <strong className="mono-metric">98%</strong>
                      <span>Operación nominal</span>
                    </div>
                  </div>

                  {/* Columna derecha: Alertas + Despacho + Barra de salud predictiva */}
                  <div className="diag-right-stack">
                    <div className="diag-top-pair">
                      <div className="diag-card">
                        <div className="mini-card-head">
                          <Bell
                            size={13}
                            className="icon-purple"
                            aria-hidden="true"
                          />
                          <span>Alertas tempranas</span>
                        </div>
                        <div className="diag-status-line">
                          <span
                            className="diag-dot-purple"
                            aria-hidden="true"
                          />
                          <strong className="mono-metric">0 anomalías</strong>
                        </div>
                        <span className="diag-sub">
                          Sin desviaciones activas
                        </span>
                      </div>

                      <div className="diag-card">
                        <div className="mini-card-head">
                          <Wrench
                            size={13}
                            className="icon-navy"
                            aria-hidden="true"
                          />
                          <span>Despacho por condición</span>
                        </div>
                        <div className="diag-status-line">
                          <Timer
                            size={13}
                            className="icon-navy"
                            aria-hidden="true"
                          />
                          <span>Próxima intervención:</span>
                        </div>
                        <strong className="diag-dispatch-hours mono-metric">
                          En 315 h de uso
                        </strong>
                      </div>
                    </div>

                    <div className="diag-health-bar-card">
                      <div className="diag-health-copy">
                        <span>Salud predictiva del sistema:</span>
                        <strong className="mono-metric">95%</strong>
                      </div>
                      <div className="diag-health-track">
                        <div
                          className="diag-health-fill"
                          style={{ width: "95%" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
