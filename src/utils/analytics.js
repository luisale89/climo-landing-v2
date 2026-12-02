// Utilidad centralizada para enviar eventos personalizados a Google Tag Manager (dataLayer) y GA4

export const trackEvent = (eventName, eventParams = {}) => {
  if (typeof window === "undefined") return;

  if (!import.meta.env.PROD) {
    console.log(`[DEV - GTM Event]: ${eventName}`, eventParams);
    return;
  }

  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...eventParams,
    });

    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, eventParams);
    }
  } catch {
    // Evita interrumpir flujos de usuario si un bloqueador impide cargar GTM
  }
};
