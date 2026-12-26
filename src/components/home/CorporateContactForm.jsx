import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Building2,
  Layers,
  Send,
  Loader2,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { trackEvent } from "../../utils/analytics";
import "../../styles/contact-form.css";
import "../../styles/home.css";

const TOPICS = [
  "Instalación HVAC",
  "Mantenimiento",
  "Gestión de Flotas HVAC",
  "Climatización por Uso (CaaS)",
  "Alianzas / Corporativo",
];

const INITIAL_STATE = {
  nombre: "",
  empresa: "",
  email: "",
  telefono: "",
  interes: TOPICS[2],
  mensaje: "",
};

export default function CorporateContactForm() {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [botcheck, setBotcheck] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const validateFields = () => {
    if (formData.nombre.trim().length < 2) {
      return "Por favor, ingrese su nombre y apellido.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      return "Por favor, ingrese un formato de correo electrónico válido.";
    }
    const cleanPhone = formData.telefono.replace(/[\s()-]+/g, "");
    const vzlaPhoneRegex = /^(\+58|0)(2\d{2}|414|424|416|426|412|422)\d{7}$/;
    const intlPhoneRegex = /^\+[1-9]\d{7,14}$/;
    if (!vzlaPhoneRegex.test(cleanPhone) && !intlPhoneRegex.test(cleanPhone)) {
      return "Teléfono inválido. Use un número venezolano (+58 o 0...) o internacional con código de país (+...).";
    }
    return null;
  };

  const handleReset = () => {
    setSuccess(false);
    setFormData(INITIAL_STATE);
    setErrorMessage("");
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");
    if (botcheck) return;

    const validationError = validateFields();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "").trim();
    if (!accessKey || accessKey === "TU_ACCESS_KEY_DE_WEB3FORMS") {
      setErrorMessage(
        "El servicio de envío de formularios no está configurado en este entorno. Escríbanos directamente a contacto@climo.com.ve.",
      );
      trackEvent("lead_corporate_error", { reason: "missing_access_key" });
      return;
    }

    const cleanName = formData.nombre.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.telefono.trim();
    const cleanCompany = formData.empresa.trim();
    const cleanMessage = formData.mensaje.trim();

    setLoading(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Nuevo Contacto CLIMO (${formData.interes}) - ${cleanName}`,
          from_name: "CLIMO HOME",
          replyto: cleanEmail,
          name: cleanName,
          nombre: cleanName,
          empresa: cleanCompany || "No indicada",
          email: cleanEmail,
          telefono: cleanPhone,
          interes: formData.interes,
          mensaje: cleanMessage || "Sin comentario adicional",
        }),
        signal: controller.signal,
      });

      const result = await response.json();
      if (response.ok && result.success) {
        trackEvent("lead_corporate_submitted", {
          interes: formData.interes,
          email_domain: cleanEmail.split("@")[1] || "unknown",
        });
        setFormData((prev) => ({
          ...prev,
          nombre: cleanName,
          email: cleanEmail,
          telefono: cleanPhone,
        }));
        setSuccess(true);
      } else {
        trackEvent("lead_corporate_error", { reason: "api_rejected" });
        setErrorMessage(
          "No se pudo procesar su mensaje en este momento. Escríbanos a contacto@climo.com.ve.",
        );
      }
    } catch (err) {
      const isTimeout = err && err.name === "AbortError";
      trackEvent("lead_corporate_error", {
        reason: isTimeout ? "timeout" : "network_error",
      });
      setErrorMessage(
        isTimeout
          ? "La solicitud tardó demasiado en responder. Verifique su conexión o escríbanos a contacto@climo.com.ve."
          : "Error de conexión al enviar la solicitud. Escríbanos a contacto@climo.com.ve.",
      );
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  }

  return (
    <section id="contacto" className="section-padding bg-subtle">
      <div className="container">
        <div className="contact-card">
          <div className="contact-header">
            <div className="section-kicker">
              <span>05</span>
              <span aria-hidden="true">·</span>
              <span>Contacto Técnico</span>
            </div>
            <h2 className="section-title">
              ¿Listo para tomar el control total de tu climatización?
            </h2>
            <p className="contact-subtitle">
              Cuéntanos si necesitas instalar un proyecto, mantener tu flota o
              implementar monitoreo IoT y cobro por uso.
            </p>
            {errorMessage && (
              <div className="form-error-banner" role="alert">
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          {success ? (
            <div className="contact-success-box">
              <CheckCircle2 size={44} className="success-icon" />
              <h3>¡Solicitud recibida con éxito!</h3>
              <p>
                Gracias, <strong>{formData.nombre}</strong>. Un especialista del
                área de <strong>{formData.interes}</strong> se pondrá en
                contacto al correo <strong>{formData.email}</strong> o teléfono{" "}
                <strong>{formData.telefono}</strong>.
              </p>
              <button
                type="button"
                className="btn-reset-form"
                onClick={handleReset}
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form-grid">
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                style={{ display: "none" }}
                tabIndex="-1"
                autoComplete="off"
              />

              <div className="form-group">
                <label htmlFor="corp-nombre">
                  <User size={15} className="label-icon" />
                  <span>Nombre y Apellido</span>
                </label>
                <input
                  type="text"
                  id="corp-nombre"
                  name="nombre"
                  required
                  disabled={loading}
                  placeholder="Ej. Luis Ramírez"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="corp-empresa">
                  <Building2 size={15} className="label-icon" />
                  <span>Empresa u organización (opcional)</span>
                </label>
                <input
                  type="text"
                  id="corp-empresa"
                  name="empresa"
                  disabled={loading}
                  placeholder="Ej. Grupo Comercial"
                  value={formData.empresa}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="corp-email">
                  <Mail size={15} className="label-icon" />
                  <span>Correo Corporativo</span>
                </label>
                <input
                  type="email"
                  id="corp-email"
                  name="email"
                  required
                  disabled={loading}
                  placeholder="nombre@empresa.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="corp-telefono">
                  <Phone size={15} className="label-icon" />
                  <span>Teléfono de Contacto</span>
                </label>
                <input
                  type="tel"
                  id="corp-telefono"
                  name="telefono"
                  required
                  disabled={loading}
                  placeholder="+58 412 1234567"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group full-width">
                <span className="field-label-span">
                  <Layers size={15} className="label-icon" />
                  <span>¿En qué te ayudamos?</span>
                </span>
                <div className="topic-radio-grid topic-radio-grid--5">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      disabled={loading}
                      className={`radio-card ${
                        formData.interes === topic ? "selected" : ""
                      }`}
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, interes: topic }))
                      }
                    >
                      <span className="radio-label">{topic}</span>
                      <div className="radio-circle" aria-hidden="true">
                        {formData.interes === topic && (
                          <div className="radio-dot" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="corp-mensaje">
                  <MessageSquare size={15} className="label-icon" />
                  <span>Mensaje breve (opcional)</span>
                </label>
                <textarea
                  id="corp-mensaje"
                  name="mensaje"
                  rows={3}
                  disabled={loading}
                  placeholder="Cuéntanos sobre tu proyecto, equipos, sedes o locales..."
                  value={formData.mensaje}
                  onChange={handleChange}
                  className="form-input form-textarea"
                />
              </div>

              <div className="form-group full-width">
                <button
                  type="submit"
                  className="btn-cta btn-submit-full"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Enviando solicitud...</span>
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      <span>Solicitar asesoría técnica</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
