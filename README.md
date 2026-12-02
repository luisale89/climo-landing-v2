# CLIMO — Plataforma IoT de Climatización Comercial

Landing page comercial B2B para **CLIMO** ([www.climo.com.ve](https://www.climo.com.ve/)), plataforma de telemetría IoT, control térmico automático por ocupación real y mantenimiento predictivo para flotas de aire acondicionado y climatización comercial.

---

## Propuesta de valor

- **Ahorro energético comprobado**: Reducción de hasta **24%** en consumo eléctrico (`kWh`) modulando setpoints y cargas según ocupación real por radar `mmWave` (sin cámaras).
- **Mantenimiento por condición**: Hasta **25%** de ahorro operativo eliminando visitas por calendario y anticipando fallas críticas de compresor mediante lectura continua de amperaje (`CT`) y delta térmico.
- **Instalación no invasiva**: Despliegue en **menos de 45 minutos por unidad** sin intervenir tuberías de refrigerante ni anular garantías de fábrica.
- **Resiliencia Edge + Nube**: Control autónomo local con buffer offline y reconexión automática ante fallas de internet en sede.

---

## Secciones de la landing

| Orden | Sección / Componente | Propósito |
| :--- | :--- | :--- |
| Barra superior | `Navbar` + `ClimoLogo` | Navegación fija, enlace directo a **Acceso App Clientes** y CTA a demo piloto |
| Hero | `Hero` + `TelemetryCard` | Propuesta de valor B2B, selector por tipo de comercio, KPIs y consola interactiva de telemetría |
| 01 | `Problems` | Diagnóstico operativo de sobrecostos eléctricos, comparativa exacta `kWh` y preámbulo hacia la arquitectura IoT |
| 02 | `Solution` | Hardware no invasivo, resiliencia Edge offline y simulador interactivo de carga térmica en 3 etapas |
| 03 | `ServiceModels` | Comparativa entre **Coordinación Inteligente** y **Servicio Integral CLIMO** |
| 04 | `Pricing` | Estructura transparente: implementación única (**CAPEX**, desde `$120 USD/unidad`) + escala **SaaS OPEX** por volumen (`$12` a `$6 USD/mes`) + barra B2B para grandes flotas |
| 05 | `RoiCalculator` | Calculadora interactiva de retorno de inversión (`Payback`, ahorro mensual/anual y tramo automático por flota) |
| 06 | `Testimonials` | Casos de éxito y métricas verificadas en retail, farmacias y centros comerciales |
| 07 | `Faq` | Acordeón técnico sobre privacidad `mmWave`, contratos vigentes, operación offline y tiempos de montaje |
| 08 | `ContactForm` | Solicitud de demo piloto / cotización integrada con **Web3Forms** |
| Pie & Legal | `Footer` + `LegalModal` | Navegación por sectores, contacto (`contacto@climo.com.ve`) y políticas legales |
| Ruta 404 | `NotFound` | Vista de error coherente con la marca, lectura de ruta solicitada, accesos rápidos y etiqueta `noindex` |

---

## Stack tecnológico

- **Frontend**: React 19 + Vite 8
- **Enrutamiento**: React Router v7 (`BrowserRouter`, manejo de anclas `/#seccion` con `ScrollToTop` y fallback `404`)
- **Iconografía**: `lucide-react`
- **Tipografía**: `Plus Jakarta Sans` (interfaz y títulos) + `JetBrains Mono` (métricas tabulares)
- **Linting**: `oxlint`

---

## Estructura del proyecto

```text
├── index.html                  # Metadatos SEO, Open Graph, GTM e inyección de JSON-LD
├── vite.config.js              # Configuración Vite + plugin de inyección Schema.org
├── public/
│   ├── og-image.png            # Tarjeta social 1200×630 para WhatsApp, LinkedIn y X
│   ├── site.webmanifest        # Manifiesto PWA alineado a paleta CLIMO (#0b132b / #0f8b87)
│   ├── favicon.svg / .ico      # Íconos vectoriales y multi-resolución
│   ├── robots.txt              # Directivas para Googlebot y rastreadores de IA
│   ├── sitemap.xml             # Mapa de sitio canónico (https://www.climo.com.ve/)
│   └── llms.txt                # Resumen técnico estructurado para buscadores de IA
└── src/
    ├── App.jsx                 # Rutas principales y composición de la landing
    ├── components/             # Secciones de interfaz y logotipo SVG (`ClimoLogo.jsx`)
    ├── data/
    │   ├── legalContent.js     # Textos de privacidad, términos y cookies
    │   ├── schemaOrg.js        # Grafo Schema.org (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`)
    │   └── serviceModels.js    # Definición de modelos de servicio
    ├── styles/                 # Hojas de estilo modulares y variables CSS (`variables.css`)
    └── utils/
        └── analytics.js        # Envío centralizado de eventos a Google Tag Manager (`dataLayer`)
```

---

## SEO, analítica e integraciones

- **SEO Técnico y Buscadores de IA (GEO)**:
  - URL canónica unificada en `https://www.climo.com.ve/` (`canonical`, `og:url`, `hreflang`, `sitemap.xml`).
  - Datos estructurados **Schema.org** definidos en `src/data/schemaOrg.js` e inyectados estáticamente en `index.html` mediante `vite.config.js` durante desarrollo y build, garantizando lectura inmediata por Google y rastreadores sin JS (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`).
  - Control *anti Soft-404* en `NotFound.jsx` agregando dinámicamente `noindex, nofollow` en rutas inexistentes.
- **Analítica**: Eventos personalizados enviados a **Google Tag Manager** (`GTM-WWLM5BL9`) a través de `src/utils/analytics.js`.
- **Formulario de contacto**: Envío serverless mediante **Web3Forms** configurado con variable de entorno.

---

## Variables de entorno

Copia `.env.example` a `.env` y configura tu clave pública de Web3Forms:

```env
VITE_WEB3FORMS_ACCESS_KEY=tu_access_key_aqui
```

---

## Comandos disponibles

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (puerto 3000)
npm run dev

# Verificar sintaxis y reglas con Oxlint
npm run lint

# Generar build de producción en dist/
npm run build

# Previsualizar el build de producción
npm run preview
```
