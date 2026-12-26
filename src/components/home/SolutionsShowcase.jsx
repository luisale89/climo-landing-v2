import React from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { trackEvent } from "../../utils/analytics";
import "../../styles/home.css";

export default function SolutionsShowcase() {
  return (
    <section id="soluciones" className="section-padding hub-solutions-dark">
      <div className="container">
        <div className="hub-solutions-header">
          <div className="section-kicker">
            <span>03</span>
            <span aria-hidden="true">·</span>
            <span>Soluciones Empaquetadas</span>
          </div>
          <h2 className="section-title">
            Una misma tecnología, dos formas de proteger tus activos
          </h2>
          <p className="section-subtitle">
            Elige el modelo que se adapta a cómo gestionas tu infraestructura de
            climatización y refrigeración.
          </p>
        </div>

        <div className="hub-solutions-grid">
          {/* Tarjeta A — Gestión de Flotas HVAC */}
          <article className="hub-solution-card hub-solution-card--flotas">
            <div className="hub-sol-top">
              <span className="hub-sol-kicker">
                Para Operaciones, Retail e Industria
              </span>
              <span className="hub-sol-badge hub-sol-badge--light">
                /flotas
              </span>
            </div>

            <h3>Gestión de Flotas HVAC</h3>
            <p className="hub-sol-desc">
              Centraliza el monitoreo en tiempo real, detecta fallas antes de
              que detengan tu operación y estandariza el mantenimiento en todas
              tus sedes.
            </p>

            <ul className="hub-sol-list">
              <li>
                <Check size={17} className="check-icon" aria-hidden="true" />
                <span>
                  Telemetría continua de variables eléctricas y térmicas en
                  cualquier tonelaje.
                </span>
              </li>
              <li>
                <Check size={17} className="check-icon" aria-hidden="true" />
                <span>
                  Alertas inteligentes para reducir paradas no planificadas.
                </span>
              </li>
              <li>
                <Check size={17} className="check-icon" aria-hidden="true" />
                <span>
                  Trazabilidad completa del desempeño desde un solo panel.
                </span>
              </li>
            </ul>

            <Link
              to="/flotas"
              className="hub-sol-btn-outline"
              onClick={() =>
                trackEvent("hub_solution_clicked", { target: "/flotas" })
              }
            >
              <span>Explorar Gestión de Flotas</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </article>

          {/* Tarjeta B — Climatización Administrada por Uso (CaaS) */}
          <article className="hub-solution-card hub-solution-card--caas">
            <div className="hub-sol-top">
              <span className="hub-sol-kicker">
                Para Arrendadores y Strip Malls
              </span>
              <span className="hub-sol-badge hub-sol-badge--dark">Nuevo</span>
            </div>

            <h3>Climatización Administrada por Uso (CaaS)</h3>
            <p className="hub-sol-desc">
              Alquila locales listos para operar sin arriesgar tu inversión.
              Nosotros medimos el uso real, cobramos al inquilino y garantizamos
              el mantenimiento.
            </p>

            <ul className="hub-sol-list">
              <li>
                <Check
                  size={17}
                  className="check-icon-bright"
                  aria-hidden="true"
                />
                <span>
                  Cobro justo al inquilino por horas efectivas de compresor
                  (TR-h) con piso mínimo.
                </span>
              </li>
              <li>
                <Check
                  size={17}
                  className="check-icon-bright"
                  aria-hidden="true"
                />
                <span>
                  Mantenimientos preventivos y fondo de correctivos menores
                  gestionados por CLIMO.
                </span>
              </li>
              <li>
                <Check
                  size={17}
                  className="check-icon-bright"
                  aria-hidden="true"
                />
                <span>
                  Registro de eventos de red eléctrica, rendimiento y Anexo
                  Técnico listo para blindar tu contrato.
                </span>
              </li>
            </ul>

            <Link
              to="/caas"
              className="btn-cta hub-sol-cta"
              onClick={() =>
                trackEvent("hub_solution_clicked", { target: "/caas" })
              }
            >
              <span>Conocer el modelo CaaS</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
