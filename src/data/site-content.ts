import {
  AppWindow,
  CalendarDays,
  Code2,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const services: {
  number: string;
  title: string;
  audience: string;
  description: string;
  features: string[];
  reference: string;
  cta: string;
  icon: LucideIcon;
  id: string;
}[] = [
  {
    number: "01",
    title: "Diseño y desarrollo web",
    audience: "Emprendedores, profesionales independientes y pymes.",
    description:
      "Sitios rápidos y adaptables, pensados para presentar tu negocio y convertir visitas en conversaciones.",
    features: ["Diseño adaptable", "Estructura enfocada en conversión", "Velocidad, SEO técnico y WhatsApp"],
    reference: "Proyectos desde $180.000 CLP · Pago único",
    cta: "Cotizar sitio web",
    icon: AppWindow,
    id: "web",
  },
  {
    number: "02",
    title: "Sistemas de agendamiento (Vuelve)",
    audience: "Estética, terapeutas, barberías, consultas y servicios por hora.",
    description:
      "Catálogo editable desde Google Sheets, registro automático y sincronización con Google Calendar, sin mensualidades de plataformas externas.",
    features: ["Catálogo editable en Sheets", "Reservas registradas automáticamente", "Google Calendar sincronizado"],
    reference: "Planes desde $200.000 CLP · Pago único",
    cta: "Ver planes de Vuelve",
    icon: CalendarDays,
    id: "agendamiento",
  },
  {
    number: "03",
    title: "Aplicaciones Android",
    audience: "Negocios, equipos en terreno o creadores que necesitan una app o validar una idea.",
    description:
      "Aplicaciones funcionales y prototipos reales para resolver tareas desde el celular.",
    features: ["Interfaz para el uso diario", "Conexión con datos, planillas o sistemas", "APK listo para instalar y acompañamiento"],
    reference: "Cotización según alcance y funcionalidades",
    cta: "Cotizar app Android",
    icon: AppWindow,
    id: "android",
  },
  {
    number: "04",
    title: "Software y automatización a medida",
    audience: "Empresas y proyectos con tareas repetitivas, inventario o flujos manuales.",
    description:
      "Herramientas digitales para ordenar procesos y reducir trabajo manual, construidas según tu operación.",
    features: ["Paneles de administración y bases de datos", "Automatización de flujos", "Arquitectura que puede crecer por etapas"],
    reference: "Cotización según alcance y módulos",
    cta: "Contar mi necesidad",
    icon: Workflow,
    id: "software",
  },
];

export const projects = [
  {
    number: "01",
    name: "NA Másoterapeuta",
    category: "Sistema de agendamiento",
    kind: "Proyecto activo",
    challenge: "Coordinar horas manualmente y actualizar los servicios a mano.",
    solution: "Catálogo de servicios editable en Google Sheets y reservas conectadas con Google Calendar.",
    result: "Servicios y reservas se gestionan desde herramientas familiares, con la agenda centralizada.",
    technologies: ["Google Sheets", "Google Calendar", "Agendamiento"],
    visual: "calendar",
    image: "/images/projects/na-masoterapeuta.png",
    imageAlt: "Sitio de NA Másoterapeuta con presentación de servicios de masoterapia y reservas.",
  },
  {
    number: "02",
    name: "Casa Agurto",
    category: "Sitio web y plataforma de gestión",
    kind: "En desarrollo",
    challenge: "Un fabricante chileno de palos de golf necesita presentar su catálogo y ordenar su gestión interna.",
    solution: "Plataforma web a medida con catálogo, contacto comercial, base de datos y gestión de rifas propia.",
    result: "En desarrollo: una plataforma que reúne la presentación comercial y la gestión interna.",
    technologies: ["Catálogo web", "Gestión interna", "Rifas"],
    visual: "website",
    image: "/images/projects/casa-agurto.png",
    imageAlt: "Diseño de Casa Agurto, empresa chilena dedicada a fabricar palos de golf.",
  },
  {
    number: "03",
    name: "Random Dungeon",
    category: "Aplicación Android",
    kind: "Aplicación Android",
    challenge: "Llevar el control de una partida de rol o juegos de mesa sin interrumpir el juego.",
    solution: "Aplicación para gestionar jugadores, enemigos, puntos de vida e historial durante la partida.",
    result: "La información de la partida queda organizada y accesible desde un dispositivo Android.",
    technologies: ["Android", "Gestión de partidas", "Historial"],
    visual: "mobile",
    image: "/images/projects/random-dungeon.png",
    imageAlt: "Captura de Random Dungeon mostrando enemigos, jugadores y puntos de vida.",
  },
];

export const faqs = [
  {
    question: "¿Qué tipo de proyectos desarrollan?",
    answer:
      "Desarrollamos sitios corporativos, landing pages, sistemas de agendamiento, aplicaciones Android y plataformas de gestión o catálogos a medida. No nos enfocamos en tiendas online tradicionales de carrito masivo con pasarelas estándar, como Shopify o WooCommerce.",
  },
  {
    question: "¿Cuánto se demora un proyecto?",
    answer:
      "Una landing page o un sistema Vuelve suele tomar entre 5 y 10 días hábiles desde que recibimos la información necesaria. Los proyectos a medida y las apps Android se planifican por etapas según su alcance.",
  },
  {
    question: "¿Hay mensualidades para Pixel Pro?",
    answer:
      "No. El desarrollo se paga una sola vez. El dominio y el hosting se contratan aparte, directamente por ti y a tu nombre; no son mensualidades para Pixel Pro.",
  },
  {
    question: "¿Cómo funciona Vuelve?",
    answer:
      "Tus clientes revisan tus servicios y solicitan una hora desde tu web. El catálogo se edita en Google Sheets y las solicitudes quedan registradas allí; según el plan, también se sincronizan con Google Calendar. Vuelve tiene tres planes desde $200.000 CLP, con pago único y sin comisiones por reserva.",
  },
  {
    question: "¿Qué necesito para empezar?",
    answer:
      "Cuéntanos qué hace tu negocio, qué te gustaría resolver y qué resultado buscas. Si ya tienes textos, imágenes o referencias, puedes compartirlos; si no, te orientamos sobre lo que hace falta.",
  },
  {
    question: "¿Qué pasa después de la entrega?",
    answer:
      "Tienes 30 días de soporte y ajustes posteriores a la entrega. Después de ese período, conversamos y cotizamos cualquier nuevo cambio según lo que necesites.",
  },
  {
    question: "¿Cuánto cuestan el dominio y el hosting?",
    answer:
      "Como referencia, un dominio .cl cuesta cerca de $11.800 al año y el hosting entre $64.000 y $76.000 al año, con IVA. El valor varía según proveedor; quedan a tu nombre y te acompañamos al contratarlos.",
  },
  {
    question: "¿Cómo puedo solicitar una cotización?",
    answer:
      "Completa el formulario de contacto y se abrirá WhatsApp con tu mensaje preparado, o escríbenos directamente al correo. Te responderemos en menos de 24 horas hábiles.",
  },
];

export const plans: {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  featured: boolean;
  badge?: string;
  note?: string;
}[] = [
  {
    name: "Inicio",
    price: "$200.000",
    tagline: "Tu web con reservas, en una sola página.",
    features: [
      "Sitio de 1 página con tu marca y colores",
      "Servicios editables desde Google Sheets",
      "Formulario de solicitud de hora que guarda en tu planilla",
      "Botón de WhatsApp",
      "Publicación en tu dominio y hosting (asistida)",
      "Video de capacitación",
    ],
    featured: false,
  },
  {
    name: "Agenda",
    price: "$350.000",
    tagline: "El sistema completo de solicitudes, con tu calendario.",
    features: [
      "Todo lo del plan Inicio",
      "Sitio de 4 páginas: Inicio, Servicios, Sobre mí y Contacto",
      "Evento automático en Google Calendar marcado “Por confirmar”",
      "Videollamada de capacitación de 30 minutos",
    ],
    featured: true,
    badge: "Recomendado",
  },
  {
    name: "Completo",
    price: "$500.000",
    tagline: "Para fidelizar y conocer a tus clientes.",
    features: [
      "Todo lo del plan Agenda",
      "Puntos de fidelización y ficha de clientes en planilla (módulo en desarrollo; consulta disponibilidad)",
      "Una sección adicional a elección",
      "Videollamada de capacitación de 60 minutos",
    ],
    featured: false,
    badge: "Módulo de puntos en desarrollo",
    note: "Los puntos de fidelización están en desarrollo. Consulta disponibilidad antes de contratar este plan.",
  },
];
