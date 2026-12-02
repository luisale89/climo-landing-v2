import { Shield, FileText, Lock } from "lucide-react";

export const LEGAL_CONTENT = {
  privacidad: {
    title: "Política de Privacidad y Protección de Datos",
    subtitle: "Tratamiento de datos corporativos y telemetría IoT en Venezuela",
    icon: Shield,
    updated: "Diciembre 2026",
    sections: [
      {
        heading: "1. Responsable del Tratamiento",
        content:
          "CLIMO IoT Solutions (en adelante, \"CLIMO\"), con domicilio operativo en Barquisimeto, Estado Lara, República Bolivariana de Venezuela, y contacto oficial en contacto@climo.com.ve, es responsable del tratamiento de los datos corporativos y operativos recolectados a través de www.climo.com.ve y su plataforma de gestión IoT.",
      },
      {
        heading: "2. Categorías de Datos Recopilados",
        content:
          "Recopilamos únicamente información estrictamente vinculada a la relación comercial B2B y la operación técnica: (a) Datos de contacto empresarial suministrados voluntariamente (nombre del representante, cargo, empresa, correo corporativo, teléfono y tamaño estimado de flota); (b) Datos técnicos de navegación mediante etiquetas analíticas; y (c) Telemetría de climatización en la plataforma (corriente eléctrica por pinza CT, temperatura de retorno/inyección, densidad de ocupación anónima, estados de operación e identificadores de nodos Edge).",
      },
      {
        heading: "3. Privacidad Física del Sensor mmWave (Sin Cámaras)",
        content:
          "Los sensores de presencia por radar milimétrico (mmWave) utilizados por CLIMO detectan exclusivamente movimiento y ocupación espacial mediante señales de radiofrecuencia de baja potencia. No capturan fotografías, video, audio, rostros ni datos biométricos que permitan identificar a trabajadores, clientes o visitantes dentro de las sedes monitoreadas.",
      },
      {
        heading: "4. Finalidad y Base de Tratamiento",
        content:
          "Los datos se utilizan para evaluar solicitudes de demo piloto y cotizaciones; habilitar y dar soporte al monitoreo 24/7, control automático térmico y alertas tempranas; generar métricas agregadas y anonimizadas para perfeccionar los algoritmos de mantenimiento predictivo; y emitir comunicaciones técnicas u operativas vinculadas al servicio contratado.",
      },
      {
        heading: "5. Seguridad, Almacenamiento y Transferencia Cloud",
        content:
          "Aplicamos cifrado en tránsito (TLS/HTTPS) y en reposo, segregación lógica por organización cliente y control de acceso por roles. Para garantizar alta disponibilidad, la telemetría y los formularios pueden procesarse en infraestructura cloud internacional bajo estándares corporativos de seguridad. CLIMO nunca vende, alquila ni cede bases de datos o telemetría de sus clientes a terceros con fines comerciales.",
      },
      {
        heading: "6. Derechos de Acceso, Rectificación y Supresión (Habeas Data)",
        content:
          "De conformidad con la Constitución de la República Bolivariana de Venezuela (Art. 28 y Art. 60) y la normativa vigente sobre mensajes de datos y protección informática, el representante autorizado de cada empresa puede solicitar el acceso, actualización, rectificación o eliminación de sus datos personales escribiendo a contacto@climo.com.ve, con respuesta dentro de un plazo máximo de diez (10) días hábiles.",
      },
    ],
  },
  terminos: {
    title: "Términos y Condiciones del Servicio B2B",
    subtitle: "Uso del sitio web, hardware IoT y plataforma SaaS CLIMO",
    icon: FileText,
    updated: "Diciembre 2026",
    sections: [
      {
        heading: "1. Ámbito Exclusivamente Comercial (B2B)",
        content:
          "Los servicios, hardware y plataforma SaaS de CLIMO están dirigidos exclusivamente a personas jurídicas, cadenas comerciales, empresas e instituciones en el territorio de la República Bolivariana de Venezuela (u otras jurisdicciones expresamente pactadas). La información de esta landing page —incluyendo estimaciones de la calculadora ROI y casos referenciales— tiene carácter orientativo y no constituye oferta contractual vinculante hasta la aceptación de una propuesta comercial o contrato de servicio.",
      },
      {
        heading: "2. Estructura Económica del Servicio",
        content:
          "El despliegue estándar comprende dos componentes complementarios: (a) una inversión inicial única de implementación y puesta en marcha (CAPEX, desde $120 USD por unidad según capacidad en TR y arquitectura del equipo), requisito necesario para cubrir sensores, nodo Edge e instalación; y (b) una suscripción mensual operativa (OPEX) escalable por volumen de equipos activos. Los montos expresados en dólares estadounidenses (USD) se facturan y liquidan conforme a la modalidad pactada en la propuesta comercial y a la normativa cambiaria y tributaria vigente en Venezuela (incluyendo su equivalente en bolívares a la tasa oficial del BCV cuando aplique).",
      },
      {
        heading: "3. Modelos Operativos: Coordinación vs. Servicio Integral",
        content:
          "Bajo el modelo de Coordinación Inteligente, CLIMO suministra la capa de telemetría, control automático y despacho de alertas técnicas hacia los contratistas o cuadrillas internas del Cliente. La ejecución presencial de mantenimientos preventivos o reparaciones mayores solo corresponde a CLIMO cuando el Cliente contrate expresamente la modalidad de Servicio Integral o apruebe órdenes de trabajo específicas.",
      },
      {
        heading: "4. Instalación No Invasiva y Custodia del Hardware",
        content:
          "El montaje de pinzas CT, termistores, radares y nodos Edge se realiza de forma externa para preservar la integridad y garantías de fábrica de los equipos HVAC. Cuando el hardware sea entregado en comodato o bajo esquema de servicio continuo, el Cliente se obliga a resguardar los dispositivos en sus sedes y abstenerse de abrir, reubicar o alterar los nodos sin autorización técnica de CLIMO.",
      },
      {
        heading: "5. Alcance del Control Automatizado y Limitación Técnica",
        content:
          "CLIMO ejecuta modulación operativa de consignas y ciclos de climatización según ocupación y reglas acordadas, y emite alertas tempranas ante anomalías eléctricas o térmicas. No obstante, el sistema NO sustituye el mantenimiento físico periódico ni responde por fallas preexistentes de compresores, deterioro mecánico inevitable, fluctuaciones o cortes del suministro eléctrico, fallas de telecomunicaciones o pérdidas indirectas sobre mercancía o inventario.",
      },
      {
        heading: "6. Autonomía Edge y Disponibilidad",
        content:
          "Ante interrupciones temporales de internet en la sede, los nodos Edge de CLIMO mantienen el control térmico local y almacenan lecturas en búfer interno según su capacidad técnica, sincronizando automáticamente con la nube al restablecerse la conexión. No habrá responsabilidad por retrasos de telemetría causados por cortes eléctricos prolongados, fallas de operadoras móviles/ISP o causas de fuerza mayor.",
      },
      {
        heading: "7. Propiedad Intelectual y Titularidad de los Datos",
        content:
          "CLIMO conserva todos los derechos sobre su marca, firmware, software en la nube, interfaces y modelos analíticos, prohibiéndose su reproducción o ingeniería inversa. El Cliente mantiene la titularidad sobre los registros históricos de sus sedes y autoriza a CLIMO a emplear métricas operativas anonimizadas para calibrar algoritmos de eficiencia energética y diagnóstico predictivo.",
      },
      {
        heading: "8. Seguridad de Acceso, Suspensión y Terminación",
        content:
          "Las credenciales de la plataforma de clientes son corporativas e intransferibles. CLIMO podrá suspender temporalmente la transmisión o el acceso SaaS ante incumplimiento de pago superior a quince (15) días tras notificación previa, manipulación no autorizada del hardware o uso indebido de la plataforma.",
      },
      {
        heading: "9. Legislación Aplicable y Jurisdicción",
        content:
          "Estos términos se rigen por las leyes de la República Bolivariana de Venezuela, incluyendo el Código de Comercio, el Código Civil, la Ley sobre Mensajes de Datos y Firmas Electrónicas y la Ley Especial contra los Delitos Informáticos. Para cualquier controversia derivada de su interpretación o ejecución, las partes fijan como domicilio especial la ciudad de Barquisimeto, Estado Lara, Venezuela, sin perjuicio de los mecanismos de conciliación previa que acuerden por escrito.",
      },
    ],
  },
  cookies: {
    title: "Política de Cookies y Medición Web",
    subtitle: "Uso de tecnologías de almacenamiento y analítica en el sitio",
    icon: Lock,
    updated: "Diciembre 2026",
    sections: [
      {
        heading: "1. ¿Qué tecnologías utilizamos?",
        content:
          "Este sitio web utiliza cookies técnicas y herramientas de medición digital para garantizar su correcto funcionamiento, recordar preferencias básicas de navegación y evaluar el desempeño comercial de las páginas informativas y de la calculadora ROI.",
      },
      {
        heading: "2. Detalle de Herramientas Activas",
        content:
          "Utilizamos Google Tag Manager (GTM) para gestionar eventos agregados de interacción (clics en botones de demo, uso de la calculadora ROI y apertura de preguntas frecuentes) sin almacenar contraseñas ni información financiera en su dispositivo. Asimismo, los envíos del formulario de contacto se transmiten cifrados mediante Web3Forms sin generar cookies publicitarias de terceros.",
      },
      {
        heading: "3. Control y Desactivación",
        content:
          "Puede restringir, bloquear o eliminar las cookies en cualquier momento desde la configuración de privacidad de su navegador. La desactivación de cookies analíticas no impide consultar la información técnica, calcular el retorno estimado ni enviar solicitudes de contacto en www.climo.com.ve.",
      },
    ],
  },
};
