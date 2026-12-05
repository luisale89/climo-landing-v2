import React, { useState } from "react";
import {
  Users,
  Thermometer,
  Zap,
  ShieldCheck,
  AlertTriangle,
  Activity,
} from "lucide-react";
import "../styles/telemetry-card.css";

const TELEMETRY_UNITS = [
  {
    id: "caracas-4",
    tabLabel: "Tienda #4",
    unitName: "Sede Caracas · Unidad Rooftop #4",
    status: "Óptimo",
    statusTone: "optimal",
    occupancy: "38%",
    occupancySub: "Consigna modulada a 23.5 °C",
    temp: "22.8 °C",
    tempSub: "Confort estable · Delta T 11.2 °C",
    current: "11.4 A",
    currentSub: "Carga modulada (62% capacidad)",
    healthPct: 98,
    healthLabel: "98% · Operación nominal",
    nextService: "315 h de uso del compresor",
    footerNote: "Control por ocupación activo · Ahorro estimado hoy: 19%",
  },
  {
    id: "farmacia-2",
    tabLabel: "Farmacia #2",
    unitName: "Farmacia Centro · Chiller #2",
    status: "En Modulación",
    statusTone: "optimal",
    occupancy: "76%",
    occupancySub: "Alta afluencia · Consigna 21.5 °C",
    temp: "21.7 °C",
    tempSub: "Protección térmica de inventario",
    current: "18.2 A",
    currentSub: "Sincronizado con Unidad #1",
    healthPct: 94,
    healthLabel: "94% · Operación nominal",
    nextService: "240 h de uso del compresor",
    footerNote: "Balanceo automático de carga térmica entre equipos",
  },
  {
    id: "hotel-3",
    tabLabel: "Hotel Piso 3",
    unitName: "Hotel Valle · Manejadora Piso 3",
    status: "Alerta Preventiva",
    statusTone: "warning",
    occupancy: "14%",
    occupancySub: "Baja ocupación · Modo ahorro 25.0 °C",
    temp: "24.8 °C",
    tempSub: "Sin impacto en confort de huéspedes",
    current: "16.9 A",
    currentSub: "Amperaje elevado respecto a línea base",
    healthPct: 79,
    healthLabel: "79% · Revisión preventiva sugerida",
    nextService: "Orden emitida al contratista (limpieza serpentín)",
    footerNote: "Desviación detectada 18 días antes de falla crítica",
  },
];

export default function TelemetryCard() {
  const [selectedId, setSelectedId] = useState(TELEMETRY_UNITS[0].id);
  const unit =
    TELEMETRY_UNITS.find((item) => item.id === selectedId) ||
    TELEMETRY_UNITS[0];

  return (
    <div className="telemetry-card">
      {/* Selector interactivo de unidades */}
      <div
        className="telemetry-tabs"
        role="tablist"
        aria-label="Ejemplos de telemetría por sede"
      >
        {TELEMETRY_UNITS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === unit.id}
            className={`telemetry-tab-btn ${item.id === unit.id ? "active" : ""}`}
            onClick={() => setSelectedId(item.id)}
          >
            {item.tabLabel}
          </button>
        ))}
      </div>

      {/* Cabecera de unidad */}
      <div className="telemetry-header">
        <div className="telemetry-title-area">
          <h3>{unit.unitName}</h3>
        </div>
        <span className={`telemetry-status ${unit.statusTone}`}>
          {unit.statusTone === "warning" ? (
            <AlertTriangle size={13} />
          ) : (
            <ShieldCheck size={13} />
          )}
          <span>{unit.status}</span>
        </span>
      </div>

      {/* Grid de métricas en vivo simuladas */}
      <div className="telemetry-metrics-grid">
        <div className="metric-box">
          <div className="metric-label">
            <Users size={14} className="icon-teal" />
            <span>Ocupación</span>
          </div>
          <div className="metric-value mono-metric teal-text">
            {unit.occupancy}
          </div>
          <span className="metric-sub">{unit.occupancySub}</span>
        </div>

        <div className="metric-box">
          <div className="metric-label">
            <Thermometer size={14} className="icon-navy" />
            <span>Temp. Ambiente</span>
          </div>
          <div className="metric-value mono-metric navy-text">{unit.temp}</div>
          <span className="metric-sub">{unit.tempSub}</span>
        </div>

        <div className="metric-box metric-box-wide">
          <div className="metric-label">
            <Zap size={14} className="icon-amber" />
            <span>Corriente Eléctrica (CT)</span>
          </div>
          <div className="metric-row-inline">
            <span className="metric-value mono-metric navy-text">
              {unit.current}
            </span>
            <span className="metric-sub">{unit.currentSub}</span>
          </div>
        </div>
      </div>

      {/* Barra de Estado de Salud Predictiva */}
      <div className="mechanical-health-box">
        <div className="health-header">
          <span className="health-title-group">
            <Activity size={14} className="icon-purple" aria-hidden="true" />
            <span>Salud predictiva del sistema</span>
          </span>
          <strong className={`mono-metric health-${unit.statusTone}`}>
            {unit.healthLabel}
          </strong>
        </div>
        <div className="progress-bar-container">
          <div
            className={`progress-bar-fill fill-${unit.statusTone}`}
            style={{ width: `${unit.healthPct}%` }}
          />
        </div>
        <p className="health-footer-text">
          Próxima intervención: <strong>{unit.nextService}</strong>
        </p>
      </div>

      {/* Footer informativo */}
      <div className="telemetry-card-footer">
        {unit.statusTone === "warning" ? (
          <Activity size={16} className="icon-purple" aria-hidden="true" />
        ) : (
          <ShieldCheck size={16} className="icon-teal" aria-hidden="true" />
        )}
        <span>{unit.footerNote}</span>
      </div>
    </div>
  );
}
