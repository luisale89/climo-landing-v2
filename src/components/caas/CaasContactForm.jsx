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
} from "lucide-react";
import { trackEvent } from "../../utils/analytics";
import "../../styles/contact-form.css";
import "../../styles/caas.css";

const EQUIPMENT_STATES = [
  "Equipos ya instalados",
  "Local en obra gris / por instalar",
  "Portafolio mixto",
];

const INITIAL_STATE = {
  nombre: "",
  email: "",
  telefono: "",
  locales: "1 - 3 locales comerciales",
  estadoEquipos: EQUIPMENT_STATES[0],
};

export default function CaasContactForm() {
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
      trackEvent("lead_caas_error", { reason: "missing_access_key" });
      return;
    }

    const cleanName = formData.nombre.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.telefono.trim();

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
          subject: `Nuevo Lead CaaS Piloto 6m - ${cleanName}`,
          from_name: "CLIMO CAAS PROPIETARIOS",
          replyto: cleanEmail,
          name: cleanName,
          nombre: cleanName,
          email: cleanEmail,
          telefono: cleanPhone,
          locales: formData.locales,
          estado_equipos: formData.estadoEquipos,
          solucion: "Climatización Administrada por Uso (CaaS)",
        }),
        signal: controller.signal,
      });

      const result = await response.json();
      if (response.ok && result.success) {
        trackEvent("lead_caas_submitted", {
          locales: formData.locales,
          estado_equipos: formData.estadoEquipos,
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
        trackEvent("lead_caas_error", { reason: "api_rejected" });
        setErrorMessage(
          "No se pudo procesar su solicitud en este momento. Escríbanos a contacto@climo.com.ve.",
        );
      }
    } catch (err) {
      const isTimeout = err && err.name === "AbortError";
      trackEvent("lead_caas_error", {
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
    <section id="contacto" className="section-padding bg-light">
      <div className="container">
        <div className="contact-card">
          <div className="contact-header">
            <div className="section-kicker">
              <span>07</span>
              <span aria-hidden="true">·</span>
              <span>Piloto de 6 meses</span>
            </div>
            <h2 className="section-title">
              Validemos la operación en un primer grupo de locales
            </h2>
            <p className="contact-subtitle">
              Comencemos con un piloto de <strong>6 meses</strong> para validar
              la medición en vivo, el mantenimiento y el esquema de cobro por
              uso sin alterar tu estructura de cobranza actual.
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
              <h3>¡Solicitud de evaluación recibida!</h3>
              <p>
                Nuestro equipo se pondrá en contacto al correo{" "}
                <strong>{formData.email}</strong> o teléfono{" "}
                <strong>{formData.telefono}</strong> para revisar tus locales y
                estructurar el piloto de 6 meses.
              </p>
              <button
                type="button"
                className="btn-reset-form"
                onClick={handleReset}
              >
                Enviar otra solicitud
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
                <label htmlFor="caas-nombre">
                  <User size={15} className="label-icon" />
                  <span>Nombre y Apellido</span>
                </label>
                <input
                  type="text"
                  id="caas-nombre"
                  name="nombre"
                  required
                  disabled={loading}
                  placeholder="Ej. Andrea Morales"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="caas-email">
                  <Mail size={15} className="label-icon" />
                  <span>Correo Corporativo</span>
                </label>
                <input
                  type="email"
                  id="caas-email"
                  name="email"
                  required
                  disabled={loading}
                  placeholder="nombre@inmobiliaria.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="caas-telefono">
                  <Phone size={15} className="label-icon" />
                  <span>Teléfono de Contacto</span>
                </label>
                <input
                  type="tel"
                  id="caas-telefono"
                  name="telefono"
                  required
                  disabled={loading}
                  placeholder="+58 412 1234567"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="caas-locales">
                  <Building2 size={15} className="label-icon" />
                  <span>Cantidad de locales</span>
                </label>
                <select
                  id="caas-locales"
                  name="locales"
                  disabled={loading}
                  value={formData.locales}
                  onChange={handleChange}
                  className="form-input form-select"
                >
                  <option value="1 - 3 locales comerciales">
                    1 - 3 locales comerciales
                  </option>
                  <option value="4 - 10 locales comerciales">
                    4 - 10 locales comerciales
                  </option>
                  <option value="11 - 25 locales comerciales">
                    11 - 25 locales comerciales
                  </option>
                  <option value="Centro comercial / +25 locales">
                    Centro comercial / +25 locales
                  </option>
                </select>
              </div>

              <div className="form-group full-width">
                <span className="field-label-span">
                  <Layers size={15} className="label-icon" />
                  <span>Situación actual de los equipos</span>
                </span>
                <div className="model-radio-grid">
                  {EQUIPMENT_STATES.map((stateLabel) => (
                    <button
                      key={stateLabel}
                      type="button"
                      disabled={loading}
                      className={`radio-card ${
                        formData.estadoEquipos === stateLabel ? "selected" : ""
                      }`}
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          estadoEquipos: stateLabel,
                        }))
                      }
                    >
                      <span className="radio-label">{stateLabel}</span>
                      <div className="radio-circle" aria-hidden="true">
                        {formData.estadoEquipos === stateLabel && (
                          <div className="radio-dot" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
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
                      <span>Solicitar evaluación de piloto (6 meses)</span>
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
