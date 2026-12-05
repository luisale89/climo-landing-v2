import React, { useEffect, useState } from "react";
import {
  Zap,
  Thermometer,
  Users,
  Wrench,
  TrendingUp,
  Bell,
  Cpu,
  WifiOff,
  Info,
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
    note: "Ahorro máximo manteniendo humedad y ventilación confortable",
  },
  {
    id: "medium",
    label: "Operación Media",
    loadPct: 73,
    setpoint: "23.0 °C",
    modeLabel: "Modo Balance / Rotación",
    modeTone: "balance",
    note: "Modulación equilibrada y rotación entre unidades de la sede",
  },
  {
    id: "peak",
    label: "Hora Pico",
    loadPct: 96,
    setpoint: "21.5 °C",
    modeLabel: "Modo Confort / Demanda",
    modeTone: "peak",
    note: "Capacidad completa sincronizada para proteger confort térmico",
  },
];

const SENSING_METRICS = [
  {
    id: "sensing-current",
    label: "Corriente (CT)",
    icon: Zap,
    iconClass: "icon-amber",
    align: "start",
    tooltip:
      "Corriente eléctrica del motor soplador del evaporador, medición no invasiva y sin interferencias a la operación.",
  },
  {
    id: "sensing-delta",
    label: "Delta Térmico",
    icon: Thermometer,
    iconClass: "icon-red",
    align: "center",
    tooltip:
      "Salto térmico del evaporador (T.entrada - T.salida), y temperaturas del tubo de cobre del evaporador.",
  },
  {
    id: "sensing-radar",
    label: "Ocupación Radar",
    icon: Users,
    iconClass: "icon-navy",
    align: "end",
    tooltip:
      "Sensor radar mmWave que mide densidad y movimiento en tiempo real sin cámaras ni datos biométricos, 100% privacidad.",
  },
];

const DIAGNOSTIC_METRICS = [
  {
    id: "diag-efficiency",
    label: "Tendencia de eficiencia",
    icon: TrendingUp,
    iconClass: "icon-teal",
    align: "start",
    tooltip:
      "Seguimiento histórico entre demanda eléctrica y capacidad de enfriamiento para detectar pérdida progresiva de rendimiento.",
  },
  {
    id: "diag-alerts",
    label: "Alertas tempranas",
    icon: Bell,
    iconClass: "icon-purple",
    align: "center",
    tooltip:
      "Notificaciones automáticas ante picos de amperaje, congelamiento en tubería o caída del delta térmico antes de una falla.",
  },
  {
    id: "diag-dispatch",
    label: "Despacho por condición",
    icon: Wrench,
    iconClass: "icon-navy",
    align: "end",
    tooltip:
      "Órdenes técnicas emitidas solo cuando la telemetría evidencia desgaste real, eliminando visitas preventivas por calendario.",
  },
];

function PipelineMetricsGrid({
  metrics,
  openTooltipId,
  onToggleTooltip,
}) {
  return (
    <div className="pipeline-metrics-grid">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        const isOpen = openTooltipId === metric.id;
        const tooltipId = `tooltip-${metric.id}`;

        return (
          <div
            key={metric.id}
            data-pipeline-metric
            className={`pipeline-metric-item ${isOpen ? "is-open" : ""}`}
          >
            <button
              type="button"
              className="pipeline-metric-trigger"
              aria-expanded={isOpen}
              aria-describedby={tooltipId}
              onClick={() => onToggleTooltip(metric.id)}
            >
              <Icon size={14} className={metric.iconClass} aria-hidden="true" />
              <span className="pipeline-metric-label">{metric.label}</span>
              <Info
                size={12}
                className="pipeline-metric-info-icon"
                aria-hidden="true"
              />
            </button>
            <div
              id={tooltipId}
              role="tooltip"
              className={`pipeline-tooltip pipeline-tooltip--${metric.align}`}
            >
              {metric.tooltip}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Solution() {
  const [presetId, setPresetId] = useState("peak");
  const [openTooltipId, setOpenTooltipId] = useState(null);

  const activePreset =
    LOAD_PRESETS.find((item) => item.id === presetId) || LOAD_PRESETS[1];

  useEffect(() => {
    if (!openTooltipId) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenTooltipId(null);
      }
    };

    const handlePointerDown = (event) => {
      if (!event.target.closest("[data-pipeline-metric]")) {
        setOpenTooltipId(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [openTooltipId]);

  const handleToggleTooltip = (metricId) => {
    setOpenTooltipId((prev) => (prev === metricId ? null : metricId));
  };

  const isStep1Open = SENSING_METRICS.some((m) => m.id === openTooltipId);
  const isStep3Open = DIAGNOSTIC_METRICS.some((m) => m.id === openTooltipId);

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
            {/* Paso 01 */}
            <div
              className={`pipeline-step pipeline-step--sensing ${isStep1Open ? "has-tooltip-open" : ""}`}
            >
              <div className="pipeline-step-num mono-metric">01</div>
              <div className="pipeline-step-content">
                <span className="pipeline-step-kicker mono-metric">
                  Paso 01 · Sensado
                </span>
                <h3>Medición continua no invasiva</h3>
                <p>
                  Captura de corriente, temperaturas de retorno e inyección y
                  densidad de ocupación sin romper garantías.
                </p>
                <PipelineMetricsGrid
                  metrics={SENSING_METRICS}
                  openTooltipId={openTooltipId}
                  onToggleTooltip={handleToggleTooltip}
                />
              </div>
            </div>

            {/* Paso 02 (Simulador interactivo) */}
            <div className="pipeline-step pipeline-step-interactive">
              <div className="pipeline-step-num mono-metric">02</div>
              <div className="pipeline-step-content">
                <span className="pipeline-step-kicker mono-metric">
                  Paso 02 · Control
                </span>
                <h3>Núcleo de control dinámico</h3>
                <p>
                  Explora cómo CLIMO ajusta la consigna y la carga del equipo
                  según la ocupación real:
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

                <div className="simulation-readout">
                  <div className="sim-readout-top">
                    <div className="sim-label-group">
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
                        Consigna {activePreset.setpoint}
                      </span>
                    </div>
                  </div>
                  <div className="widget-bar">
                    <div
                      className={`widget-fill widget-fill--${activePreset.modeTone}`}
                      style={{ width: `${activePreset.loadPct}%` }}
                    />
                  </div>
                  <p className="sim-note">{activePreset.note}</p>
                </div>
              </div>
            </div>

            {/* Paso 03 */}
            <div
              className={`pipeline-step pipeline-step--diagnostic ${isStep3Open ? "has-tooltip-open" : ""}`}
            >
              <div className="pipeline-step-num mono-metric">03</div>
              <div className="pipeline-step-content">
                <span className="pipeline-step-kicker mono-metric">
                  Paso 03 · Diagnóstico
                </span>
                <h3>Analítica de salud y despacho técnico</h3>
                <p>
                  Detecta desviaciones de amperaje y pérdida térmica antes de
                  que el compresor falle, reemplazando las visitas por
                  calendario con despachos por condición real.
                </p>
                <PipelineMetricsGrid
                  metrics={DIAGNOSTIC_METRICS}
                  openTooltipId={openTooltipId}
                  onToggleTooltip={handleToggleTooltip}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
