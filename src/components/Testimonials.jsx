import React, { useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { ACTIVE_SECTORS, TESTIMONIALS_DATA } from "../data/testimonials";
import "../styles/testimonials.css";

export default function Testimonials({
  id = "testimonios",
  kickerNumber = "06",
  kickerLabel = "Resultados Comprobados",
  title = "Avalado por operadores y gerentes",
  subtitle = "Así optimizan sus redes de climatización y aire acondicionado en empresas comerciales en Venezuela con la plataforma CLIMO.",
  bgClass = "bg-light",
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  const totalPages = Math.ceil(TESTIMONIALS_DATA.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTestimonials = TESTIMONIALS_DATA.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <section id={id} className={`section-padding ${bgClass}`}>
      <div className="container">
        <div className="testimonials-header">
          <div className="section-kicker">
            <span>{kickerNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{kickerLabel}</span>
          </div>
          <h2 className="section-title">{title}</h2>
          <p className="testimonials-subtitle">{subtitle}</p>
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
