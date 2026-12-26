import React from "react";
import { AlertTriangle, Scale, Store } from "lucide-react";
import "../../styles/caas.css";

export default function CaasProblems() {
  return (
    <section className="section-padding bg-subtle">
      <div className="container">
        <div className="caas-section-header">
          <div className="section-kicker danger-kicker">
            <span>01</span>
            <span aria-hidden="true">·</span>
            <span>El problema del alquiler tradicional</span>
          </div>
          <h2 className="section-title">
            Un riesgo silencioso y costoso para el propietario
          </h2>
          <p className="section-subtitle">
            En Venezuela, cuando un propietario alquila un local comercial con
            equipos de aire acondicionado o refrigeración instalados, asume
            pérdidas y conflictos evitables.
          </p>
        </div>

        <div className="caas-problems-grid">
          <article className="caas-problem-card">
            <span className="problem-eyebrow eyebrow-amber">
              <AlertTriangle size={15} className="problem-icon" />
              <span className="mono-metric">Desgaste acelerado</span>
            </span>
            <h3>Pérdida de valor del activo</h3>
            <p>
              El inquilino suele postergar el mantenimiento preventivo para
              ahorrar costos. El equipo trabaja sucio, forzado y su vida útil se
              reduce drásticamente.
            </p>
            <div className="caas-problem-stage" aria-hidden="true">
              <div className="stage-compare-line">
                <span>Con mantenimiento al día</span>
                <strong className="mono-metric">100% vida útil</strong>
              </div>
              <div className="stage-bar-track">
                <div
                  className="stage-bar-fill stage-bar--teal"
                  style={{ width: "100%" }}
                />
              </div>
              <div className="stage-compare-line">
                <span>Sin preventivo continuo</span>
                <strong className="mono-metric">Degradación severa</strong>
              </div>
              <div className="stage-bar-track">
                <div
                  className="stage-bar-fill stage-bar--amber"
                  style={{ width: "48%" }}
                />
              </div>
            </div>
          </article>

          <article className="caas-problem-card">
            <span className="problem-eyebrow eyebrow-red">
              <Scale size={15} className="problem-icon" />
              <span className="mono-metric">Sin evidencia técnica</span>
            </span>
            <h3>Disputas interminables</h3>
            <p>
              Cuando un compresor falla, el inquilino alega &ldquo;desgaste
              natural&rdquo; para que pague el propietario; el propietario
              sospecha &ldquo;negligencia&rdquo;, pero carece de datos
              objetivos.
            </p>
            <div className="caas-problem-stage" aria-hidden="true">
              <div className="stage-dispute-row">
                <div className="dispute-box">
                  Inquilino
                  <span>&ldquo;Desgaste natural&rdquo;</span>
                </div>
                <span className="dispute-vs">VS</span>
                <div className="dispute-box">
                  Propietario
                  <span>&ldquo;Negligencia&rdquo;</span>
                </div>
              </div>
              <div className="stage-compare-line">
                <span>Trazabilidad eléctrica e historial</span>
                <strong className="mono-metric">0 registros</strong>
              </div>
              <div className="stage-bar-track">
                <div
                  className="stage-bar-fill stage-bar--red"
                  style={{ width: "12%" }}
                />
              </div>
            </div>
          </article>

          <article className="caas-problem-card">
            <span className="problem-eyebrow eyebrow-amber">
              <Store size={15} className="problem-icon" />
              <span className="mono-metric">Barrera comercial</span>
            </span>
            <h3>Locales menos competitivos</h3>
            <p>
              Si se entrega el local en obra gris, muchos prospectos desisten
              por el alto desembolso inicial (CapEx) que exige comprar e
              instalar equipamiento térmico.
            </p>
            <div className="caas-problem-stage" aria-hidden="true">
              <div className="stage-capex-row">
                <div className="capex-item">
                  <span>Entrega en obra gris</span>
                  <strong className="mono-metric">Alto CapEx</strong>
                </div>
                <div className="stage-bar-track">
                  <div
                    className="stage-bar-fill stage-bar--navy"
                    style={{ width: "36%" }}
                  />
                </div>
                <div className="capex-item capex-item--climo">
                  <span>Local equipado + CLIMO</span>
                  <strong className="mono-metric">Plug &amp; Play</strong>
                </div>
                <div className="stage-bar-track">
                  <div
                    className="stage-bar-fill stage-bar--teal"
                    style={{ width: "92%" }}
                  />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
