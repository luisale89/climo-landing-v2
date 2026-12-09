import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Si la URL tiene un ancla (ej. /#contacto), esperamos el render y hacemos scroll
      const scrollTimer = setTimeout(() => {
        const element = document.getElementById(hash.replace("#", ""));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
      return () => clearTimeout(scrollTimer);
    }

    // Si es una ruta normal (ej. /terminos), subimos al inicio
    window.scrollTo({ top: 0, behavior: "smooth" });
    return undefined;
  }, [pathname, hash]);

  return null;
}
