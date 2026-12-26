import React, { useState } from "react";
import { Sliders, Wrench, Zap, Info, ArrowRight } from "lucide-react";
import { trackEvent } from "../utils/analytics";
import "../styles/roi_calculator.css";

const TARIFA_BASE_SAAS = 12;

export default function RoiCalculator() {
  const [sedes, setSedes] = useState(5);
  const [equiposPorSede, setEquiposPorSede] = useState(4);
  const [mantenimiento, setMantenimiento] = useState(40);
  const [energia, setEnergia] = useState(200);

  // Cálculos dinámicos de flota
  const totalEquipos = sedes * equiposPorSede;
  const ahorroMantenimientoMes = totalEquipos * mantenimiento * 0.25;
  const ahorroEnergiaMes = totalEquipos * energia * 0.1;
  const ahorroMesTotal = ahorroMantenimientoMes + ahorroEnergiaMes;
  const ahorroBrutoAno = ahorroMesTotal * 12;

  // Escalones fijos de tarifa SaaS por volumen de flota
  const obtenerTramoSaas = (equipos) => {
    if (equipos <= 10) return { tarifa: 12, rango: "1 - 10 equipos" };
    if (equipos <= 30) return { tarifa: 9, rango: "11 - 30 equipos" };
    if (equipos <= 90) return { tarifa: 8, rango: "31 - 90 equipos" };
    if (equipos <= 200) return { tarifa: 7, rango: "91 - 200 equipos" };
    return { tarifa: 6, rango: "200+ equipos" };
  };

  const { tarifa: tarifaSaas, rango: rangoVolumen } =
    obtenerTramoSaas(totalEquipos);
  const descuentoVolumenPct = Math.round(
    ((TARIFA_BASE_SAAS - tarifaSaas) / TARIFA_BASE_SAAS) * 100,
  );
  const ahorroMensualSaaS = (TARIFA_BASE_SAAS - tarifaSaas) * totalEquipos;

  const setupFeeInicial = totalEquipos * 120;
  const costoSaasMes = totalEquipos * tarifaSaas;
  const costoSaasAnual = costoSaasMes * 12;

  const ahorroNetoAno1 = ahorroBrutoAno - (setupFeeInicial + costoSaasAnual);

  const flujoNetoMensual = ahorroMesTotal - costoSaasMes;
  const paybackMeses =
    flujoNetoMensual > 0
      ? (setupFeeInicial / flujoNetoMensual).toFixed(1)
      : null;

  const handleSliderChange = (setter, value) => {
    setter(value);
  };

  const handleMouseUp = (value, paramName) => {
    trackEvent("roi_calculator_interacted", {
      parametro: paramName,
      nuevo_valor: value,
      flota_total: totalEquipos,
      tarifa_saas_unitaria: tarifaSaas,
      descuento_volumen_pct: descuentoVolumenPct,
      ahorro_mtto_mes: ahorroMantenimientoMes,
      ahorro_energia_mes: ahorroEnergiaMes,
    });
  };

  return (
    <section id="roi" className="section-padding bg-light">
      <div className="container">
        <div className="roi-header">
          <div className="section-kicker">
            <span>05</span>
            <span aria-hidden="true">·</span>
            <span>Proyección Financiera</span>
          </div>
          <h2 className="section-title">
            Calculadora de retorno de inversión (ROI)
          </h2>
          <p className="section-subtitle">
            Ajuste los parámetros reales de su red de sucursales para estimar el
            ahorro mensual y el tiempo de recuperación de la inversión.
          </p>
        </div>

        <div className="roi-main-card">
          <div className="roi-grid">
            {/* Columna Izquierda: Parámetros */}
            <div className="roi-column left-col">
              <div className="column-title">
                <Sliders size={18} className="icon-teal" />
                <h3>Parámetros de su red</h3>
              </div>

              <div className="slider-group">
                <div className="slider-label">
                  <label htmlFor="roi-sedes">Número de sedes o tiendas</label>
                  <div className="value-box mono-metric">{sedes} sedes</div>
                </div>
                <input
                  id="roi-sedes"
                  type="range"
                  min="1"
                  max="30"
                  value={sedes}
                  onChange={(e) =>
                    handleSliderChange(setSedes, Number(e.target.value))
                  }
                  onMouseUp={(e) =>
                    handleMouseUp(Number(e.target.value), "sedes")
                  }
                  onTouchEnd={(e) =>
                    handleMouseUp(Number(e.target.value), "sedes")
                  }
                  className="custom-slider teal-slider"
                />
              </div>

              <div className="slider-group">
                <div className="slider-label">
                  <label htmlFor="roi-equipos">Equipos HVAC por sede</label>
                  <div className="value-box mono-metric">
                    {equiposPorSede} equipos
                  </div>
                </div>
                <input
                  id="roi-equipos"
                  type="range"
                  min="1"
                  max="20"
                  value={equiposPorSede}
                  onChange={(e) =>
                    handleSliderChange(
                      setEquiposPorSede,
                      Number(e.target.value),
                    )
                  }
                  onMouseUp={(e) =>
                    handleMouseUp(Number(e.target.value), "equipos_por_sede")
                  }
                  onTouchEnd={(e) =>
                    handleMouseUp(Number(e.target.value), "equipos_por_sede")
                  }
                  className="custom-slider teal-slider"
                />
              </div>

              {/* Resumen de Flota sin pills */}
              <div className="flota-summary-card">
                <div className="flota-summary-top">
                  <span>
                    Flota total:{" "}
                    <strong className="mono-metric">
                      {totalEquipos} equipos
                    </strong>
                  </span>
                  <span className="tier-meta">Tramo: {rangoVolumen}</span>
                </div>

                <div className="flota-summary-pricing">
                  <div className="saas-rate-display">
                    <span>Cuota SaaS:</span>
                    {descuentoVolumenPct > 0 && (
                      <span className="old-rate mono-metric">
                        ${TARIFA_BASE_SAAS}
                      </span>
                    )}
                    <strong className="mono-metric">${tarifaSaas} USD</strong>
                    <small>/mes p/equipo</small>
                  </div>

                  {descuentoVolumenPct > 0 ? (
                    <span className="discount-note mono-metric">
                      -{descuentoVolumenPct}% volumen · Ahorras $
                      {ahorroMensualSaaS}/mes
                    </span>
                  ) : (
                    <span className="base-rate-note">
                      Descuentos desde 11 equipos
                    </span>
                  )}
                </div>
              </div>

              <div className="slider-group">
                <div className="slider-label">
                  <label htmlFor="roi-mtto" className="label-with-icon">
                    <Wrench size={15} className="icon-teal" />
                    <span>Gasto mensual mantenimiento p/equipo</span>
                  </label>
                  <div className="value-box mono-metric">
                    ${mantenimiento} USD
                  </div>
                </div>
                <input
                  id="roi-mtto"
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={mantenimiento}
                  onChange={(e) =>
                    handleSliderChange(setMantenimiento, Number(e.target.value))
                  }
                  onMouseUp={(e) =>
                    handleMouseUp(Number(e.target.value), "mantenimiento")
                  }
                  onTouchEnd={(e) =>
                    handleMouseUp(Number(e.target.value), "mantenimiento")
                  }
                  className="custom-slider teal-slider"
                />
                <div className="slider-meta">
                  <span>
                    Impacto estimado: 25% ahorro por servicio condicional
                  </span>
                </div>
              </div>

              <div className="slider-group">
                <div className="slider-label">
                  <label htmlFor="roi-energia" className="label-with-icon">
                    <Zap size={15} className="icon-purple" />
                    <span>Gasto mensual energético p/equipo</span>
                  </label>
                  <div className="value-box mono-metric">${energia} USD</div>
                </div>
                <input
                  id="roi-energia"
                  type="range"
                  min="90"
                  max="600"
                  step="10"
                  value={energia}
                  onChange={(e) =>
                    handleSliderChange(setEnergia, Number(e.target.value))
                  }
                  onMouseUp={(e) =>
                    handleMouseUp(Number(e.target.value), "energia")
                  }
                  onTouchEnd={(e) =>
                    handleMouseUp(Number(e.target.value), "energia")
                  }
                  className="custom-slider purple-slider"
                />
                <div className="slider-meta">
                  <span>
                    Base conservadora: 10% de ahorro por modulación (hasta 24%
                    en sedes de alta variación)
                  </span>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Proyección */}
            <div className="roi-column right-col">
              <div className="column-title flex-between">
                <h3>Proyección de ahorro neto</h3>
                <span className="resumen-meta">Resumen de flota</span>
              </div>

              <div className="ahorros-mini-grid">
                <div className="mini-card">
                  <small>Ahorro mantenimiento (25%)</small>
                  <div className="mini-amount mono-metric">
                    $
                    {Math.round(ahorroMantenimientoMes).toLocaleString("en-US")}{" "}
                    <span>/mes</span>
                  </div>
                  <span className="mini-subtext">Por servicio condicional</span>
                </div>
                <div className="mini-card">
                  <small>Ahorro energético (10%)</small>
                  <div className="mini-amount mono-metric purple-text">
                    ${Math.round(ahorroEnergiaMes).toLocaleString("en-US")}{" "}
                    <span>/mes</span>
                  </div>
                  <span className="mini-subtext">Por control optimizado</span>
                </div>
              </div>

              <div className="hero-saving-card">
                <span className="hero-card-tag">
                  Ahorro bruto anual proyectado
                </span>
                <div className="hero-card-amount mono-metric">
                  ${ahorroBrutoAno.toLocaleString("en-US")}{" "}
                  <small>USD / año</small>
                </div>
                <div className="hero-card-footer">
                  <span>Ahorro neto Año 1 (tras instalación y SaaS):</span>
                  <strong className="mono-metric">
                    ${Math.round(ahorroNetoAno1).toLocaleString("en-US")} USD
                  </strong>
                </div>
              </div>

              <div className="payback-box">
                <div>
                  <h4>Retorno de inversión inicial (Payback)</h4>
                  <p>Recuperación del costo de implementación</p>
                </div>
                <div className="payback-value mono-metric">
                  {paybackMeses ? (
                    <>
                      ~{paybackMeses} <span>meses</span>
                    </>
                  ) : (
                    <span>Evaluar caso</span>
                  )}
                </div>
              </div>

              <a
                href="#contacto"
                className="btn-cta roi-cta-btn"
                onClick={() =>
                  trackEvent("roi_cta_clicked", {
                    flota_total: totalEquipos,
                    ahorro_bruto_anual: Math.round(ahorroBrutoAno),
                  })
                }
              >
                <span>Validar estas cifras en una Demo Piloto</span>
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="info-box">
          <Info size={18} className="info-icon" />
          <p>
            El cálculo usa una estimación conservadora de 10% en ahorro
            energético (en operaciones de alta variación alcanza hasta 24%),
            implementación inicial ($120 USD/unidad) y tarifa SaaS escalonada
            desde $12/mes (1–10 eq) hasta $6/mes (200+ eq).{" "}
            <strong>
              Con su flota actual aplica un {descuentoVolumenPct}% de descuento
              mensual.
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}
