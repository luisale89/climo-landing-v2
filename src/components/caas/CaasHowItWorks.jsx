import React from "react";
import { ArrowRight, Gauge, ReceiptText, Wrench } from "lucide-react";
import "../../styles/caas.css";

export default function CaasHowItWorks() {
  return (
    <section id="como-funciona" className="section-padding bg-light">
      <div className="container">
        <div className="caas-section-header">
          <div className="section-kicker">
            <span>02</span>
            <span aria-hidden="true">·</span>
            <span>Climatización Administrada por Uso</span>
          </div>
          <h2 className="section-title">¿Cómo funciona en 3 pasos?</h2>
          <p className="section-subtitle">
            CLIMO actúa como tu socio estratégico y operador
            técnico-tecnológico. Tú conservas la propiedad del equipo (y
            recuperas tu inversión dentro del canon de arrendamiento); nosotros
            operamos el servicio de principio a fin.
          </p>
        </div>

        <div className="caas-steps-wrapper">
          <div className="caas-steps-flow">
            <article className="caas-step-card caas-step-card--01">
              <div className="caas-step-head">
                <span className="caas-step-num">01</span>
                <Gauge
                  size={20}
                  className="caas-step-icon"
                  aria-hidden="true"
                />
              </div>
              <h3>Medición exacta en cualquier capacidad</h3>
              <p>
                Instalamos nuestro hardware de monitoreo en cada unidad —sin
                importar su tonelaje ni configuración (desde equipos comerciales
                ligeros hasta unidades paquete de gran capacidad o sistemas de
                refrigeración)— registrando horas de uso del sistema y del
                compresor (TR-h), rendimiento operativo y eventos de problemas
                en la red eléctrica.
              </p>
              <div className="caas-step-chip">TR-h + Eventos de red</div>
            </article>

            <div className="caas-step-arrow" aria-hidden="true">
              <ArrowRight size={20} />
            </div>

            <article className="caas-step-card caas-step-card--02">
              <div className="caas-step-head">
                <span className="caas-step-num">02</span>
                <ReceiptText
                  size={20}
                  className="caas-step-icon"
                  aria-hidden="true"
                />
              </div>
              <h3>Cobro justo por horas de uso</h3>
              <p>
                El día 1 de cada mes, el inquilino recibe un reporte
                transparente y paga una tarifa variable solo por el frío real
                que consumió (con un piso mínimo mensual que protege la
                conservación del equipo).
              </p>
              <div className="caas-step-chip">Factura día 1 al inquilino</div>
            </article>

            <div className="caas-step-arrow" aria-hidden="true">
              <ArrowRight size={20} />
            </div>

            <article className="caas-step-card caas-step-card--03">
              <div className="caas-step-head">
                <span className="caas-step-num">03</span>
                <Wrench
                  size={20}
                  className="caas-step-icon"
                  aria-hidden="true"
                />
              </div>
              <h3>Mantenimiento garantizado y fondo de reserva</h3>
              <p>
                Con lo recaudado por uso, CLIMO ejecuta los mantenimientos
                preventivos por calendario u horas reales de trabajo, cubre
                consumibles menores y administra un fondo para reparaciones
                correctivas menores.
              </p>
              <div className="caas-step-chip">Preventivo + Fondo activo</div>
            </article>
          </div>

          <div className="caas-value-strip">
            <span>
              <strong>Propiedad protegida:</strong> el dueño mantiene el activo
              y recupera su inversión dentro del canon de arrendamiento.
            </span>
            <a href="#contacto" className="pricing-roi-link">
              <span>Evaluar piloto de 6 meses</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
