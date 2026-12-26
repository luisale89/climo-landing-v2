import React from "react";
import {
  Check,
  ArrowRight,
  Wrench,
  Fan,
  Cpu,
  Thermometer,
  Bell,
  ClipboardCheck,
  Monitor,
  Truck,
  Award,
} from "lucide-react";
import "../styles/service-models.css";
import { trackEvent } from "../utils/analytics";
import { SERVICE_MODELS } from "../data/serviceModels";

export default function ServiceModels({ onSelectModel }) {
  const handleSelectModel = (modelName) => {
    trackEvent("service_model_selected", { modelo_seleccionado: modelName });
    onSelectModel(modelName);
  };

  return (
    <section id="modelos" className="section-padding models-section-dark">
      <div className="container">
        <div className="models-header">
          <div className="section-kicker">
            <span>03</span>
            <span aria-hidden="true">·</span>
            <span>Modelos de Servicio</span>
          </div>
          <h2 className="section-title">
            Dos esquemas operativos adaptados a su estructura
          </h2>
          <p className="section-subtitle">
            Integre nuestra capa de telemetría sobre sus contratistas actuales o
            delegue la operación técnica completa bajo un solo Acuerdo de Nivel
            de Servicio (ANS).
          </p>
        </div>

        <div className="models-grid">
          {/* Tarjeta 1: Coordinación Inteligente */}
          <article className="model-card">
            <div
              className="model-diagram-stage model-diagram-light"
              role="img"
              aria-label="Diagrama de flujo operativo de Coordinación Inteligente: Telemetría CLIMO detecta desvíos, emite alerta predictiva y coordina el despacho condicional de sus contratistas actuales."
            >
              <div className="diagram-top-bridge diagram-top-bridge-light">
                <span className="diagram-bracket-line" aria-hidden="true" />
                <span className="diagram-header-chip diagram-header-chip-light">
                  Flujo Operativo · Supervisión &amp; Despacho
                </span>
              </div>

              <div className="diagram-flow diagram-flow-coord">
                <div className="diagram-node diagram-node-light">
                  <div className="diagram-sensor-cluster" aria-hidden="true">
                    <span className="sensor-unit-box">
                      <Fan size={20} strokeWidth={1.9} />
                    </span>
                    <span className="sensor-edge-pill">
                      <Cpu size={14} strokeWidth={2} />
                    </span>
                    <span className="sensor-therm-pill">
                      <Thermometer size={14} strokeWidth={2.1} />
                    </span>
                  </div>
                  <div className="diagram-node-copy">
                    <strong className="diagram-node-title">
                      Telemetría CLIMO
                    </strong>
                    <span className="diagram-node-sub">
                      Consumo, Delta T, Amperaje
                    </span>
                  </div>
                </div>

                <div className="diagram-alert-bridge" aria-hidden="true">
                  <div className="diagram-alert-chip">
                    <strong>Alerta Predictiva</strong>
                    <span>Desvío detectado</span>
                  </div>
                  <div className="diagram-dashed-track">
                    <span className="dashed-segment" />
                    <span className="diagram-bell-badge">
                      <Bell size={14} strokeWidth={2.1} />
                    </span>
                    <span className="dashed-segment dashed-arrow-end" />
                  </div>
                </div>

                <div className="diagram-node diagram-node-light">
                  <div
                    className="diagram-icon-tile diagram-icon-tile-light"
                    aria-hidden="true"
                  >
                    <ClipboardCheck size={22} strokeWidth={1.9} />
                  </div>
                  <div className="diagram-node-copy">
                    <strong className="diagram-node-title">
                      Sus contratistas actuales
                    </strong>
                    <span className="diagram-node-sub">
                      Despacho condicional · Solo cuando se requiere
                    </span>
                  </div>
                </div>
              </div>

              <div className="diagram-footer-chip diagram-footer-chip-light">
                Capa IoT independiente · No interviene contratos vigentes
              </div>
            </div>

            <div className="model-body">
              <div className="model-meta-line">
                <span>Capa de Inteligencia IoT</span>
                <span aria-hidden="true">·</span>
                <span>Para equipos propios o terceros</span>
              </div>

              <h3>Coordinación Inteligente</h3>
              <p className="model-description">
                <strong>Potenciamos a sus contratistas actuales.</strong> CLIMO
                supervisa la salud térmica y eléctrica de cada equipo para
                despachar a su personal técnico únicamente cuando la condición
                real lo exige.
              </p>

              <ul className="model-list">
                <li>
                  <Check size={17} className="check-icon" />
                  <span>
                    Conserva sus proveedores de mantenimiento actuales
                  </span>
                </li>
                <li>
                  <Check size={17} className="check-icon" />
                  <span>Elimina visitas rutinarias improductivas</span>
                </li>
                <li>
                  <Check size={17} className="check-icon" />
                  <span>
                    Alertas y reportes técnicos accionables por sucursal
                  </span>
                </li>
              </ul>

              <button
                type="button"
                className="btn-model-outline"
                onClick={() => handleSelectModel(SERVICE_MODELS.smart_service)}
              >
                Elegir Coordinación Inteligente
              </button>
            </div>
          </article>

          {/* Tarjeta 2: Gestión Integral de Flota (Destacada Oscura) */}
          <article className="model-card model-card-featured">
            <div
              className="model-diagram-stage model-diagram-dark"
              role="img"
              aria-label="Diagrama de Centro de Control Unificado CLIMO 24/7: equipos HVAC conectados a CLIMO Platform, ejecución de cuadrillas técnicas certificadas CLIMO y ANS Garantizado."
            >
              <div className="diagram-top-bridge diagram-top-bridge-dark">
                <span className="diagram-bracket-line" aria-hidden="true" />
                <span className="diagram-header-chip diagram-header-chip-dark">
                  Centro de Control Unificado CLIMO 24/7
                </span>
              </div>

              <div className="diagram-flow diagram-flow-integral">
                <div className="diagram-mini-unit" aria-hidden="true">
                  <Fan size={17} strokeWidth={1.9} />
                  <Thermometer
                    size={12}
                    strokeWidth={2.2}
                    className="mini-unit-therm"
                  />
                  <span className="mini-unit-label">Sensores en equipos</span>
                </div>

                <ArrowRight
                  size={13}
                  className="diagram-flow-arrow"
                  aria-hidden="true"
                />

                <div className="diagram-node diagram-node-dark">
                  <div
                    className="diagram-icon-tile diagram-icon-tile-dark"
                    aria-hidden="true"
                  >
                    <Monitor size={20} strokeWidth={1.9} />
                  </div>
                  <div className="diagram-node-copy">
                    <strong className="diagram-node-title">
                      CLIMO Platform
                    </strong>
                    <span className="diagram-node-sub">
                      Modulación por ocupación · Operación 24/7
                    </span>
                  </div>
                </div>

                <ArrowRight
                  size={13}
                  className="diagram-flow-arrow"
                  aria-hidden="true"
                />

                <div className="diagram-node diagram-node-dark diagram-node-crew">
                  <div className="diagram-crew-cluster" aria-hidden="true">
                    <span className="diagram-icon-tile diagram-icon-tile-dark">
                      <Truck size={20} strokeWidth={1.9} />
                    </span>
                    <span className="crew-wrench-badge">
                      <Wrench size={11} strokeWidth={2.3} />
                    </span>
                  </div>
                  <div className="diagram-node-copy">
                    <strong className="diagram-node-title">
                      Cuadrillas Técnicas Certificadas CLIMO
                    </strong>
                    <span className="diagram-node-sub">
                      Preventivo + Correctivo
                    </span>
                  </div>
                </div>

                <ArrowRight
                  size={13}
                  className="diagram-flow-arrow"
                  aria-hidden="true"
                />

                <div className="diagram-node diagram-node-dark">
                  <div
                    className="diagram-icon-tile diagram-icon-tile-teal"
                    aria-hidden="true"
                  >
                    <Award size={20} strokeWidth={1.9} />
                  </div>
                  <div className="diagram-node-copy">
                    <strong className="diagram-node-title">
                      ANS Garantizado (SLA)
                    </strong>
                    <span className="diagram-node-sub">
                      Disponibilidad &amp; Temperatura
                    </span>
                  </div>
                </div>
              </div>

              <div className="diagram-footer-chip diagram-footer-chip-dark">
                Gestión 100% delegada · Responsabilidad única
              </div>
            </div>

            <div className="model-body">
              <div className="model-meta-line featured-meta">
                <span className="featured-recommended-tag">Recomendado</span>
                <span aria-hidden="true">·</span>
                <span>Gestión Integral Llave en Mano</span>
              </div>

              <h3>Gestión Integral de Flota</h3>
              <p className="model-description">
                <strong>Nos hacemos cargo de todo.</strong> Instalamos la
                telemetría, modulamos la climatización según la ocupación real y
                ejecutamos preventivos y correctivos bajo demanda.
              </p>

              <ul className="model-list">
                <li>
                  <Check size={17} className="check-icon-bright" />
                  <span>Un solo proveedor responsable con ANS garantizado</span>
                </li>
                <li>
                  <Check size={17} className="check-icon-bright" />
                  <span>
                    Cuadrillas técnicas certificadas CLIMO bajo demanda
                  </span>
                </li>
                <li>
                  <Check size={17} className="check-icon-bright" />
                  <span>
                    Control centralizado sin carga operativa para su gerencia
                  </span>
                </li>
              </ul>

              <button
                type="button"
                className="btn-cta btn-model-primary"
                onClick={() =>
                  handleSelectModel(SERVICE_MODELS.integral_service)
                }
              >
                <span>Elegir Gestión Integral</span>
                <ArrowRight size={17} />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
