export const climoSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.climo.com.ve/#organization",
      name: "CLIMO",
      legalName: "CLIMO IoT Solutions",
      url: "https://www.climo.com.ve/",
      logo: {
        "@type": "ImageObject",
        url: "https://www.climo.com.ve/android-chrome-512x512.png",
        width: 512,
        height: 512,
      },
      email: "contacto@climo.com.ve",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Barquisimeto",
        addressRegion: "Lara",
        addressCountry: "VE",
      },
      areaServed: [
        { "@type": "Country", name: "Venezuela" },
        { "@type": "Place", name: "Latinoamérica" },
      ],
      knowsAbout: [
        "Instalación de sistemas HVAC y refrigeración comercial e industrial",
        "Mantenimiento preventivo y correctivo HVAC",
        "Monitoreo IoT HVAC",
        "Control térmico por ocupación con radar mmWave",
        "Mantenimiento predictivo de aire acondicionado y refrigeración comercial",
        "Climatización administrada por uso (Cooling-as-a-Service)",
        "Eficiencia energética en climatización comercial",
        "Edge computing industrial",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.climo.com.ve/#website",
      url: "https://www.climo.com.ve/",
      name: "CLIMO",
      description:
        "Empresa de ingeniería térmica, mantenimiento e IoT industrial con tecnología propia para el ciclo completo de climatización, gestión de flotas HVAC y climatización por uso (CaaS).",
      publisher: { "@id": "https://www.climo.com.ve/#organization" },
      inLanguage: "es",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.climo.com.ve/flotas#platform",
      name: "CLIMO Gestión de Flotas HVAC",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Edge IoT",
      url: "https://www.climo.com.ve/flotas",
      inLanguage: "es",
      provider: { "@id": "https://www.climo.com.ve/#organization" },
      description:
        "Plataforma IoT no invasiva para monitoreo de corriente y temperatura, control automático por ocupación con radar mmWave y mantenimiento predictivo de flotas de aire acondicionado comercial.",
      featureList: [
        "Instalación no invasiva en menos de 45 minutos sin pérdida de garantía",
        "Sensado eléctrico con pinza CT y delta térmico en tiempo real",
        "Radar de presencia mmWave sin cámaras ni vulneración de privacidad",
        "Autonomía Edge offline con buffer local y reconexión automática",
        "Alertas tempranas de compresor y despacho técnico por condición real",
      ],
      offers: [
        {
          "@type": "Offer",
          name: "Implementación inicial (CAPEX, pago único por unidad)",
          price: "120",
          priceCurrency: "USD",
          description:
            "Desde $120 USD por unidad según capacidad (TR) y arquitectura (Split, Paquete, Chiller). Incluye sensores industriales, radar mmWave, nodo Edge 4G/Wi-Fi y comisionamiento en sitio.",
        },
        {
          "@type": "Offer",
          name: "Suscripción SaaS operativa (OPEX mensual por unidad)",
          price: "6",
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            minPrice: 6,
            maxPrice: 12,
            priceCurrency: "USD",
            unitText: "unidad por mes",
          },
          description:
            "Escala automática por volumen desde $12/mes (1–10 equipos) hasta $6/mes (200+ equipos).",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.climo.com.ve/caas#service",
      name: "CLIMO Climatización Administrada por Uso (CaaS)",
      serviceType: "Cooling-as-a-Service (Frío como Servicio)",
      url: "https://www.climo.com.ve/caas",
      provider: { "@id": "https://www.climo.com.ve/#organization" },
      areaServed: { "@type": "Country", name: "Venezuela" },
      description:
        "Modelo de climatización y refrigeración administrada por uso para propietarios de locales comerciales y centros comerciales. Telemetría en cualquier capacidad (TR-h), cobro directo al inquilino, mantenimiento garantizado y respaldo legal.",
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.climo.com.ve/flotas#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Cómo funcionan exactamente los sensores de ocupación y carga térmica sin invadir la privacidad?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Utilizamos sensores de presencia por Radar (mmWave) que detectan patrones de movimiento sin capturar imágenes, rostros ni video. Garantizan 100% de cumplimiento con normativas de privacidad mientras envían métricas en tiempo real a CLIMO.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo evita CLIMO que el aire se apague cuando hay pocos clientes y afecte la experiencia?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "El sistema no apaga los equipos de aire acondicionado de golpe; modula dinámicamente las consignas de temperatura y potencia basándose en la densidad térmica real y umbrales mínimos de confort configurados, manteniendo un microclima agradable sin desperdiciar energía en zonas vacías.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo se integra CLIMO con nuestros contratistas de mantenimiento o técnicos fijos actuales?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CLIMO actúa como el cerebro supervisor de su red. Cuando un equipo de climatización o aire acondicionado excede parámetros de desgaste o requiere atención, la plataforma emite un reporte técnico detallado y directo al proveedor o cuadrilla asignada, optimizando sus rutas y reduciendo visitas en vano.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué pasa si ya tenemos contratos anuales preventivos firmados con terceros?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Es el escenario ideal para el modelo de Coordinación Inteligente. No necesita cancelar sus contratos; CLIMO se integra como la capa analítica para asegurar que sus proveedores acudan estrictamente cuando el equipo lo necesite por condición real, ahorrando costos de visitas innecesarias.",
          },
        },
        {
          "@type": "Question",
          name: "¿La instalación del hardware IoT requiere suspender las operaciones comerciales?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. La instalación es completamente no invasiva y se realiza en ventanas de mantenimiento fuera de horario comercial o en lapsos breves por equipo (menos de 45 minutos), sin alterar tableros principales ni romper garantías de fábrica.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué sucede si la conexión a internet de la tienda se interrumpe?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nuestros nodos de monitoreo y telemetría IoT poseen almacenamiento y procesamiento local (edge computing). Si la red cae, el sistema autónomo sigue regulando los equipos de manera local y sincroniza los datos históricos con la nube tan pronto se restablece la conexión.",
          },
        },
      ],
    },
  ],
};
