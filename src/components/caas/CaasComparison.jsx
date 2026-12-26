import React from "react";
import { Check } from "lucide-react";
import "../../styles/caas.css";

const COMPARISON_ROWS = [
  {
    factor: "Atractivo para alquilar el local",
    traditional:
      "Bajo (el inquilino debe invertir en equipos) o riesgoso (se entrega sin control).",
    climoLead: "Alto:",
    climoDetail:
      "Local plug & play listo para operar sin CapEx en climatización o refrigeración.",
  },
  {
    factor: "Ejecución de mantenimientos",
    traditional: "Depende de la buena voluntad del inquilino.",
    climoLead: "Automática:",
    climoDetail: "Ejecutada por CLIMO según horas efectivas de uso.",
  },
  {
    factor: "Fallas por problemas eléctricos",
    traditional: "Discusiones sin pruebas entre dueño e inquilino.",
    climoLead: "Trazabilidad total:",
    climoDetail:
      "Detección de eventos en la red eléctrica y diagnóstico del equipo para deslindar responsabilidades.",
  },
  {
    factor: "Cobranza del mantenimiento",
    traditional:
      "El propietario debe perseguir al inquilino o pagar reparaciones de su bolsillo.",
    climoLead: "Separada del alquiler:",
    climoDetail:
      "CLIMO factura y cobra el uso directamente al inquilino.",
  },
  {
    factor: "Estado del activo al entregar",
    traditional: "Frecuentemente deteriorado y sin historial.",
    climoLead: "Documentado:",
    climoDetail: "Historial técnico completo y vida útil extendida.",
  },
];

export default function CaasComparison() {
  return (
    <section id="comparativa" className="section-padding bg-subtle">
      <div className="container">
        <div className="caas-section-header">
          <div className="section-kicker">
            <span>03</span>
            <span aria-hidden="true">·</span>
            <span>Comparativa Operativa</span>
          </div>
          <h2 className="section-title">
            Alquiler Tradicional vs. Modelo CLIMO
          </h2>
          <p className="section-subtitle">
            Una comparación directa entre asumir el riesgo técnico por cuenta
            propia y delegarlo a un esquema transparente administrado por uso.
          </p>
        </div>

        <div className="caas-table-card">
          <div className="caas-table-scroll">
            <table className="caas-compare-table">
              <thead>
                <tr>
                  <th className="col-factor">Factor</th>
                  <th className="col-trad">Alquiler Tradicional</th>
                  <th className="col-climo">
                    <span className="col-climo-eyebrow">Modelo recomendado</span>
                    <span className="col-climo-title">
                      Climatización Administrada por Uso (CLIMO)
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.factor}>
                    <td className="cell-factor">{row.factor}</td>
                    <td className="cell-trad">{row.traditional}</td>
                    <td className="cell-climo">
                      <div className="cell-climo-inner">
                        <span className="cell-climo-check" aria-hidden="true">
                          <Check size={14} strokeWidth={2.75} />
                        </span>
                        <span className="cell-climo-text">
                          <strong>{row.climoLead}</strong> {row.climoDetail}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
