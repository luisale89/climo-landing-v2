import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Cpu,
  Layers,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { trackEvent } from "../utils/analytics";
import { SERVICE_MODELS } from "../data/serviceModels";
import "../styles/contact-form.css";

const INITIAL_FORM_STATE = {
  nombre: "",
  email: "",
  telefono: "",
  equipos: "5 - 10 equipos de Climatización",
};

export default function ContactForm({ selectedModel, setModel }) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [botcheck, setBotcheck] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  // Validación robusta para nombre, correo y teléfono móvil venezolano
  const validateFormFields = () => {
    const cleanName = formData.nombre.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.telefono.replace(/[\s()-]+/g, "");

    if (cleanName.length < 2) {
      return "Por favor, ingrese su nombre y apellido.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return "Por favor, ingrese un formato de correo electrónico válido.";
    }

    const vzlaPhoneRegex = /^(\+58|0)(2\d{2}|414|424|416|426|412|422)\d{7}$/;
    const intlPhoneRegex = /^\+[1-9]\d{7,14}$/;
    if (!vzlaPhoneRegex.test(cleanPhone) && !intlPhoneRegex.test(cleanPhone)) {
      return "Teléfono inválido. Use un número venezolano (+58 o 0...) o internacional con código de país (+...).";
    }

    return null;
  };

  const handleReset = () => {
    setSuccess(false);
    setFormData(INITIAL_FORM_STATE);
    setErrorMessage("");
    setModel(SERVICE_MODELS.integral_service);
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");

    if (botcheck) return;

    const validationError = validateFormFields();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "").trim();
    if (!accessKey || accessKey === "TU_ACCESS_KEY_DE_WEB3FORMS") {
      setErrorMessage(
        "El servicio de envío de formularios no está configurado en este entorno. Escríbanos directamente a contacto@climo.com.ve.",
      );
      trackEvent("lead_form_error", { reason: "missing_access_key" });
      return;
    }

    const cleanName = formData.nombre.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.telefono.trim();
    const emailDomain = cleanEmail.split("@")[1] || "unknown";

    setLoading(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const payload = {
        access_key: accessKey,
        subject: `Nuevo Lead Piloto CLIMO - ${cleanName}`,
        from_name: "CLIMO LP FORM",
        replyto: cleanEmail,
        name: cleanName,
        nombre: cleanName,
        email: cleanEmail,
        telefono: cleanPhone,
        equipos: formData.equipos,
        modelo: selectedModel,
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        trackEvent("lead_form_submitted", {
          email_domain: emailDomain,
          equipos_piloto: formData.equipos,
          modelo_preferido: selectedModel,
        });

        setFormData((prev) => ({
          ...prev,
          nombre: cleanName,
          email: cleanEmail,
          telefono: cleanPhone,
        }));
        setSuccess(true);
      } else {
        trackEvent("lead_form_error", { reason: "api_rejected" });
        setErrorMessage(
          "No se pudo procesar su solicitud en este momento. Intente nuevamente o escríbanos a contacto@climo.com.ve.",
        );
      }
    } catch (err) {
      const isTimeout = err && err.name === "AbortError";
      trackEvent("lead_form_error", {
        reason: isTimeout ? "timeout" : "network_error",
      });
      setErrorMessage(
        isTimeout
          ? "La solicitud tardó demasiado en responder. Verifique su conexión o escríbanos a contacto@climo.com.ve."
          : "Error de conexión al enviar la solicitud. Verifique su internet o contáctenos en contacto@climo.com.ve.",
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
              <span>08</span>
              <span aria-hidden="true">·</span>
              <span>Prueba de Concepto Piloto</span>
            </div>
            <h2 className="section-title">
              Solicite su evaluación técnica y propuesta piloto
            </h2>
            <p className="contact-subtitle">
              Conecte un primer grupo de equipos y compruebe las{" "}
              <strong>ventajas operativas de CLIMO</strong> en su propia
              infraestructura. La evaluación inicial no tiene costo.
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
                Un especialista técnico se pondrá en contacto al correo{" "}
                <strong>{formData.email}</strong> o al teléfono{" "}
                <strong>{formData.telefono}</strong> para coordinar la
                evaluación y despliegue del piloto.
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
                <label htmlFor="nombre">
                  <User size={15} className="label-icon" />
                  <span>Nombre y Apellido</span>
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  required
                  disabled={loading}
                  placeholder="Ej. María González"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  <Mail size={15} className="label-icon" />
                  <span>Correo Corporativo</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  disabled={loading}
                  placeholder="mgonzalez@empresa.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="telefono">
                  <Phone size={15} className="label-icon" />
                  <span>Teléfono de Contacto</span>
                </label>
                <input
                  type="tel"
                  id="telefono"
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
                <label htmlFor="equipos">
                  <Cpu size={15} className="label-icon" />
                  <span>Equipos a conectar en piloto</span>
                </label>
                <select
                  id="equipos"
                  name="equipos"
                  disabled={loading}
                  value={formData.equipos}
                  onChange={handleChange}
                  className="form-input form-select"
                >
                  <option value="1 - 4 equipos de Climatización">
                    1 - 4 equipos de Climatización
                  </option>
                  <option value="5 - 10 equipos de Climatización">
                    5 - 10 equipos de Climatización
                  </option>
                  <option value="11 - 25 equipos de Climatización">
                    11 - 25 equipos de Climatización
                  </option>
                  <option value="Más de 25 equipos">
                    Más de 25 equipos (Flota grande)
                  </option>
                </select>
              </div>

              <div className="form-group full-width">
                <span className="field-label-span">
                  <Layers size={15} className="label-icon" />
                  <span>Modelo de interés</span>
                </span>
                <div className="model-radio-grid">
                  <button
                    type="button"
                    disabled={loading}
                    className={`radio-card ${
                      selectedModel === SERVICE_MODELS.smart_service
                        ? "selected"
                        : ""
                    }`}
                    onClick={() => setModel(SERVICE_MODELS.smart_service)}
                  >
                    <span className="radio-label">
                      Coordinación de Mis Contratistas
                    </span>
                    <div className="radio-circle" aria-hidden="true">
                      {selectedModel === SERVICE_MODELS.smart_service && (
                        <div className="radio-dot" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={loading}
                    className={`radio-card ${
                      selectedModel === SERVICE_MODELS.integral_service
                        ? "selected"
                        : ""
                    }`}
                    onClick={() => setModel(SERVICE_MODELS.integral_service)}
                  >
                    <span className="radio-label">
                      Gestión Integral Llave en Mano
                    </span>
                    <div className="radio-circle" aria-hidden="true">
                      {selectedModel === SERVICE_MODELS.integral_service && (
                        <div className="radio-dot" />
                      )}
                    </div>
                  </button>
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
                      <span>Solicitar Evaluación Técnica y Piloto</span>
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
