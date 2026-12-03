import React from "react";
import { Zap, CalendarSync, Users, ShieldAlert, ArrowDown } from "lucide-react";
import "../styles/problems.css";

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
                comercial o durante horas de baja afluencia disparan la factura
                eléctrica y aceleran el desgaste mecánico del compresor sin
                aportar confort adicional.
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

          {/* Tarjeta 2 */}
          <article className="problem-card">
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
            <p>
              Contratos fijos mensuales que intervienen equipos por fecha y no
              por horas reales de funcionamiento del compresor, desperdiciando
              presupuesto técnico.
            </p>
            <div className="problem-impact-foot">
              <span className="impact-label">Impacto:</span>
              <strong className="impact-value mono-metric">
                +30% gasto en visitas innecesarias
              </strong>
            </div>
          </article>

          {/* Tarjeta 3 */}
          <article className="problem-card">
            <div className="problem-top-meta">
              <span className="problem-eyebrow eyebrow-amber">
                <Users size={15} className="problem-icon" aria-hidden="true" />
                <span className="mono-metric">Sin estándar corporativo</span>
              </span>
            </div>
            <h3>Gestión local fragmentada</h3>
            <p>
              Ajustes manuales improvisados por personal en cada sucursal
              generan temperaturas inconsistentes, incomodidad en tienda y nula
              trazabilidad central.
            </p>
            <div className="problem-impact-foot">
              <span className="impact-label">Impacto:</span>
              <strong className="impact-value mono-metric">
                0% visibilidad centralizada
              </strong>
            </div>
          </article>

          {/* Tarjeta 4 */}
          <article className="problem-card">
            <div className="problem-top-meta">
              <span className="problem-eyebrow eyebrow-red">
                <ShieldAlert
                  size={15}
                  className="problem-icon"
                  aria-hidden="true"
                />
                <span className="mono-metric">Paradas no planificadas</span>
              </span>
            </div>
            <h3>Correctivos de emergencia</h3>
            <p>
              Sin telemetría de amperaje ni alertas tempranas, la gerencia se
              entera de la falla cuando el compresor colapsa y exige repuestos
              urgentes de alto costo.
            </p>
            <div className="problem-impact-foot">
              <span className="impact-label">Impacto:</span>
              <strong className="impact-value impact-value--critical mono-metric">
                Hasta 72h de parada crítica
              </strong>
            </div>
          </article>
        </div>

        {/* Preámbulo de alto impacto hacia la solución IoT */}
        <div className="problems-bridge">
          <div className="bridge-connector-line" aria-hidden="true" />
          <div className="problems-preamble-card">
            <div className="preamble-copy">
              <span className="preamble-kicker mono-metric">
                Solución no invasiva · Flota existente
              </span>
              <h3>
                Dejar de operar a ciegas no requiere cambiar sus equipos
                actuales
              </h3>
              <p>
                Telemetría externa, control por ocupación real y diagnóstico
                predictivo listos para operar en menos de 45 minutos por unidad.
              </p>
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
