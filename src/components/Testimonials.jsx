import React, { useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import "../styles/testimonials.css";

const ACTIVE_SECTORS = [
  "Farmacias",
  "Retail & Tiendas",
  "Centros Comerciales",
  "Supermercados",
  "Edificios Corporativos",
  "Hotelería",
];

const testimonialsData = [
  {
    impact: "-24% consumo eléctrico en sucursales",
    quote:
      "Implementar la capa de coordinación inteligente con CLIMO nos permitió reducir un 24% el consumo eléctrico en nuestras sucursales de Caracas sin afectar el confort térmico de los visitantes.",
    name: "Carlos Mendoza",
    role: "Director de Operaciones · Cadena Retail",
    initials: "CM",
    tone: "navy",
  },
  {
    impact: "0 fallas críticas en temporada alta",
    quote:
      "Pasar de mantenimientos fijos a un esquema por condición nos salvó de fallas críticas en los compresores durante la temporada de mayor afluencia comercial.",
    name: "Mariana Figuera",
    role: "Gerente de Mantenimiento de Flota",
    initials: "MF",
    tone: "teal",
  },
  {
    impact: "Reducción drástica de emergencias nocturnas",
    quote:
      "La visibilidad en tiempo real sobre la salud mecánica de los equipos de climatización nos dio control operativo total y eliminó las llamadas de emergencia fuera de horario.",
    name: "Roberto Silva",
    role: "Jefe de Infraestructura & Frío Comercial",
    initials: "RS",
    tone: "slate",
  },
  {
    impact: "Ahorro sostenido sin renovar equipos",
    quote:
      "El soporte técnico 24/7 combinado con la modulación automática por ocupación nos ha generado un ahorro sostenido sin tener que reemplazar la flota HVAC existente.",
    name: "Elena Rostro",
    role: "Administradora General · Centro Comercial",
    initials: "ER",
    tone: "purple",
  },
];

export default function Testimonials() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  const totalPages = Math.ceil(testimonialsData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTestimonials = testimonialsData.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <section id="testimonios" className="section-padding bg-light">
      <div className="container">
        <div className="testimonials-header">
          <div className="section-kicker">
            <span>06</span>
            <span aria-hidden="true">·</span>
            <span>Resultados Comprobados</span>
          </div>
          <h2 className="section-title">Avalado por operadores y gerentes</h2>
          <p className="testimonials-subtitle">
            Así optimizan sus redes de climatización y aire acondicionado en
            empresas comerciales en Venezuela con la plataforma CLIMO.
          </p>
        </div>

        {/* Franja limpia de sectores atendidos (reemplaza ticker roto) */}
        <div
          className="sectors-strip"
          aria-label="Sectores comerciales atendidos"
        >
          <span className="sectors-label">Sectores atendidos:</span>
          <div className="sectors-list">
            {ACTIVE_SECTORS.map((sector, idx) => (
              <React.Fragment key={sector}>
                <span className="sector-name">{sector}</span>
                {idx < ACTIVE_SECTORS.length - 1 && (
                  <span className="sector-sep" aria-hidden="true">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Tarjetas de Testimonios */}
        <div className="testimonials-grid">
          {currentTestimonials.map((item) => (
            <article key={item.name} className="testimonial-card">
              <div className="testimonial-top">
                <span className="testimonial-impact mono-metric">
                  {item.impact}
                </span>
                <Quote size={24} className="quote-icon" aria-hidden="true" />
              </div>

              <p className="testimonial-quote">"{item.quote}"</p>

              <div className="testimonial-author">
                <div
                  className={`author-monogram tone-${item.tone}`}
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div className="author-info">
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="pagination-controls">
            <button
              type="button"
              className="pagination-btn"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Página anterior"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="pagination-dots">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNumber = idx + 1;
                return (
                  <button
                    key={pageNumber}
                    type="button"
                    className={`pagination-dot ${currentPage === pageNumber ? "active" : ""}`}
                    onClick={() => handlePageChange(pageNumber)}
                    aria-label={`Ir a la página ${pageNumber}`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className="pagination-btn"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Página siguiente"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
