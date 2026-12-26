import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { trackEvent } from "../../utils/analytics";
import "../../styles/faq.css";

const caasFaqData = [
  {
    question: "¿Puedo aplicar CaaS en equipos ya instalados o con varios años de uso?",
    answer:
      "Sí. Antes de iniciar realizamos un diagnóstico técnico y levantamos el Acta de Entrega Inicial para documentar la condición real de cada equipo. Así tanto el propietario como el inquilino parten de una línea base objetiva.",
  },
  {
    question: "¿Cómo se calcula el consumo TR-h que paga el inquilino?",
    answer:
      "Nuestros sensores miden las horas efectivas de operación del compresor y el régimen eléctrico del equipo. El día 1 de cada mes se genera un reporte transparente con el uso real (TR-h) más el piso mínimo acordado para asegurar el mantenimiento preventivo.",
  },
  {
    question: "¿Qué pasa si un equipo falla por mal uso o problema eléctrico?",
    answer:
      "El sistema detecta eventos de problemas en la red eléctrica y monitorea variables del equipo para diagnóstico, rendimiento y control de horas de uso del sistema y del compresor. Ante una falla, manipulación no autorizada o falta de pago, cuentas con evidencia objetiva según el Anexo Técnico.",
  },
  {
    question: "¿Quién cobra la cuota mensual de mantenimiento al inquilino?",
    answer:
      "Es configurable según tu administración: CLIMO puede encargarse de facturar y recaudar directamente la cuota variable al inquilino, o puedes incluirla y cobrarla tú mismo junto con tu canon de arrendamiento.",
  },
  {
    question: "¿Qué ocurre si el inquilino entra en mora o desocupa el local durante el piloto?",
    answer:
      "Ante mora puedes configurar previamente el apagado remoto o un límite de temperatura seguro que evite desgaste adicional sin generar riesgo para las personas. Si el contrato termina, el equipo y su historial técnico quedan documentados para el próximo arrendatario.",
  },
];

export default function CaasFaq() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleToggle = (index, questionText) => {
    const nextIndex = activeIndex === index ? null : index;
    setActiveIndex(nextIndex);

    if (nextIndex !== null) {
      trackEvent("caas_faq_accordion_opened", {
        faq_index: index,
        faq_question: questionText,
      });
    }
  };

  return (
    <section id="faq" className="section-padding bg-subtle">
      <div className="container">
        <div className="faq-layout">
          <div className="faq-header">
            <div className="section-kicker">
              <span>06</span>
              <span aria-hidden="true">·</span>
              <span>Preguntas Frecuentes</span>
            </div>
            <h2 className="section-title">Dudas clave de propietarios</h2>
            <p className="faq-subtitle">
              Respuestas directas sobre equipos existentes, cobranza, mora y
              respaldo legal antes de iniciar el piloto de 6 meses.
            </p>
          </div>

          <div className="faq-list">
            {caasFaqData.map((item, index) => {
              const isOpen = activeIndex === index;
              return (
                <div
                  key={item.question}
                  className={`faq-card ${isOpen ? "active" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-question-bar"
                    onClick={() => handleToggle(index, item.question)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-question-text">{item.question}</span>
                    {isOpen ? (
                      <ChevronUp size={18} className="faq-arrow" />
                    ) : (
                      <ChevronDown size={18} className="faq-arrow" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="faq-answer-content">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
