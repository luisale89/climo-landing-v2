import React from "react";
import { Check, ArrowRight, Building2, Wrench } from "lucide-react";
import "../styles/service-models.css";
import { trackEvent } from "../utils/analytics";
import { SERVICE_MODELS } from "../data/serviceModels";
import retailClimateImg from "../assets/images/retail_climate_space_1796156695195.jpg";
import operationsEngineerImg from "../assets/images/operations_engineer_hvac_1796156695307.jpg";

export default function ServiceModels({ onSelectModel }) {
  const handleSelectModel = (modelName) => {
    trackEvent("service_model_selected", { modelo_seleccionado: modelName });
    onSelectModel(modelName);
  };

  return (
    <section id="modelos" className="section-padding bg-subtle">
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
            <div className="model-media-frame">
              <img
                src={retailClimateImg}
                alt="Interior de farmacia y tienda retail con difusores lineales de aire acondicionado comercial"
                className="model-media-img"
                referrerPolicy="no-referrer"
              />
              <div className="model-media-fallback" aria-hidden="true">
                <Building2 size={28} />
                <span>Red Comercial Multi-Sede</span>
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
            <div className="model-media-frame">
              <img
                src={operationsEngineerImg}
                alt="Ingeniero de operaciones inspeccionando cuarto mecánico de climatización comercial"
                className="model-media-img"
                referrerPolicy="no-referrer"
              />
              <div className="model-media-fallback" aria-hidden="true">
                <Wrench size={28} />
                <span>Operación Llave en Mano</span>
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
