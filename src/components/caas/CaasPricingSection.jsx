import React from "react";
import {
  Building2,
  UserCheck,
  Wallet,
  ShieldAlert,
  Check,
  ArrowRight,
} from "lucide-react";
import Pricing from "../Pricing";
import "../../styles/caas.css";

export default function CaasPricingSection() {
  return (
    <div id="precios" className="caas-pricing-bundle">
      {/* Reutiliza exactamente el componente de precios de /flotas para la cuota del arrendador */}
      <Pricing
        sectionId="precios-arrendador"
        kickerNumber="05"
        kickerLabel="Precios y Responsabilidades"
        title="Estructura transparente: arrendador vs. inquilino"
        subtitle={
          <>
            En el modelo CaaS, el <strong>arrendador</strong> cubre la
            inversión tecnológica mostrada abajo (Setup Fee único + suscripción
            mensual SaaS operativa), mientras que el <strong>inquilino</strong>{" "}
            asume los costos variables de operación y mantenimiento según el uso
            y características de su equipo.
          </>
        }
        showRoiLink={false}
        showEnterpriseBar={false}
      />

      {/* Desglose de responsabilidades + reglas de cobranza y mora */}
      <section className="caas-resp-section">
        <div className="container">
          <div className="caas-resp-grid">
            <article className="caas-resp-card caas-resp-card--owner">
              <div className="caas-resp-head">
                <span
                  className="caas-benefit-icon caas-benefit-icon--navy"
                  aria-hidden="true"
                >
                  <Building2 size={20} />
                </span>
                <span className="caas-resp-tag mono-metric">
                  Arrendador / Propietario
                </span>
              </div>
              <h3>Qué cubre el dueño de los equipos</h3>
              <ul className="caas-resp-list">
                <li>
                  <Check size={16} className="check-icon" aria-hidden="true" />
                  <span>
                    <strong>Setup fee inicial único</strong> (desde $120 USD por
                    unidad) para hardware IoT, montaje y calibración.
                  </span>
                </li>
                <li>
                  <Check size={16} className="check-icon" aria-hidden="true" />
                  <span>
                    <strong>Suscripción mensual SaaS operativa</strong> ($6–$12
                    USD/mes según volumen de equipos activos).
                  </span>
                </li>
                <li>
                  <Check size={16} className="check-icon" aria-hidden="true" />
                  <span>
                    Conserva la propiedad del activo, visibilidad ejecutiva 24/7
                    y trazabilidad técnica ante cualquier eventualidad.
                  </span>
                </li>
              </ul>
            </article>

            <article className="caas-resp-card caas-resp-card--tenant">
              <div className="caas-resp-head">
                <span
                  className="caas-benefit-icon caas-benefit-icon--purple"
                  aria-hidden="true"
                >
                  <UserCheck size={20} />
                </span>
                <span className="caas-resp-tag caas-resp-tag--purple mono-metric">
                  Inquilino del local
                </span>
              </div>
              <h3>Qué cubre el inquilino</h3>
              <ul className="caas-resp-list">
                <li>
                  <Check size={16} className="check-icon" aria-hidden="true" />
                  <span>
                    <strong>
                      Costos variables de mantenimiento y operación
                    </strong>{" "}
                    del sistema HVAC.
                  </span>
                </li>
                <li>
                  <Check size={16} className="check-icon" aria-hidden="true" />
                  <span>
                    Tarifa ajustada a las características reales de cada local:
                    tipo de equipo, capacidad en TR, régimen de uso y
                    condiciones operativas.
                  </span>
                </li>
                <li>
                  <Check size={16} className="check-icon" aria-hidden="true" />
                  <span>
                    Reporte mensual transparente respaldado por horas efectivas
                    de compresor (TR-h) y registros eléctricos auditables.
                  </span>
                </li>
              </ul>
            </article>
          </div>

          <div className="caas-policies-grid">
            <article className="caas-policy-card">
              <span
                className="caas-benefit-icon caas-benefit-icon--teal"
                aria-hidden="true"
              >
                <Wallet size={20} />
              </span>
              <div>
                <span className="caas-policy-kicker mono-metric">
                  Modalidad de cobranza
                </span>
                <h4>A tu criterio: gestionada por CLIMO o directa</h4>
                <p>
                  Podemos encargarnos directamente del cobro mensual de la cuota
                  de mantenimiento al inquilino, o puedes recaudarla tú mismo
                  junto con tu canon de arrendamiento. Tú eliges el esquema que
                  mejor se adapte a tu administración.
                </p>
              </div>
            </article>

            <article className="caas-policy-card">
              <span
                className="caas-benefit-icon caas-benefit-icon--navy"
                aria-hidden="true"
              >
                <ShieldAlert size={20} />
              </span>
              <div>
                <span className="caas-policy-kicker mono-metric">
                  Protocolo configurable ante mora
                </span>
                <h4>Apagado remoto o límite de temperatura seguro</h4>
                <p>
                  Cuando un local entra en mora, defines previamente si el
                  sistema queda <strong>apagado</strong> o{" "}
                  <strong>limitado a una temperatura de operación</strong> que
                  no genere mayor desgaste al equipo ni represente un riesgo
                  para las personas dentro del local.
                </p>
              </div>
            </article>
          </div>

          <div className="caas-pricing-cta-bar">
            <div>
              <strong>¿Quieres estimar el esquema para tus locales?</strong>
              <span>
                Evaluamos tus equipos y te presentamos la estructura exacta
                entre inversión del propietario y cuota variable del inquilino.
              </span>
            </div>
            <a href="#contacto" className="btn-cta">
              <span>Evaluar mis locales</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
