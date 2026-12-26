import React from "react";
import { Link } from "react-router-dom";
import {
  Wrench,
  FileCheck2,
  ShieldAlert,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";
import "../../styles/caas.css";

const OWNER_BENEFITS = [
  {
    icon: Wrench,
    tone: "teal",
    title: "Cero carga operativa",
    desc: "No tienes que coordinar técnicos, revisar filtros ni perseguir pagos de mantenimiento.",
  },
  {
    icon: FileCheck2,
    tone: "purple",
    title: "Protección legal lista para usar",
    desc: "Te entregamos el Anexo Técnico de Climatización y Refrigeración y el Acta de Entrega Inicial listos para anexar a tus contratos de arrendamiento.",
  },
  {
    icon: ShieldAlert,
    tone: "navy",
    title: "Control total",
    desc: "En caso de mora o manipulación no autorizada del equipo por parte del inquilino, CLIMO tiene respaldo contractual para gestionar la suspensión remota del servicio.",
  },
  {
    icon: LayoutDashboard,
    tone: "teal",
    title: "Visibilidad ejecutiva",
    desc: "Acceso a un panel de control con el estado, salud operativa y consumo de toda tu flota de equipos en tiempo real, sin importar el tamaño o tonelaje de cada local.",
  },
];

export default function CaasLegalBenefits() {
  return (
    <section id="beneficios" className="section-padding caas-benefits-dark">
      <div className="container">
        <div className="caas-section-header">
          <div className="section-kicker">
            <span>04</span>
            <span aria-hidden="true">·</span>
            <span>Beneficios clave para el propietario</span>
          </div>
          <h2 className="section-title">
            Respaldo técnico, contractual y ejecutivo en un solo aliado
          </h2>
          <p className="section-subtitle">
            Diseñado para propietarios individuales, administradoras
            inmobiliarias y centros comerciales que buscan proteger su inversión
            sin sumar carga administrativa.
          </p>
        </div>

        <div className="caas-benefits-grid">
          {OWNER_BENEFITS.map((item) => {
            const IconComp = item.icon;
            return (
              <article key={item.title} className="caas-benefit-card">
                <span
                  className={`caas-benefit-icon caas-benefit-icon--${item.tone}`}
                  aria-hidden="true"
                >
                  <IconComp size={20} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="caas-shared-tech-bar">
          <div>
            <strong>Respaldado por la misma tecnología propia CLIMO IoT</strong>
            <span>
              Sensado externo no invasivo, autonomía Edge offline y operación
              compatible con cualquier equipo térmico.
            </span>
          </div>
          <Link to="/#nosotros" className="pricing-roi-link">
            <span>Conocer CLIMO</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
