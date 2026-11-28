"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ChevronLeft,
  ChevronRight,
  Code2,
  Layers3,
  Mail,
  Menu,
  MessageCircle,
  MousePointer2,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { faqs, plans, projects, services } from "@/data/site-content";
import { siteConfig } from "@/lib/config";
import { ContactForm } from "@/components/contact-form";

const navItems = [
  ["Inicio", "#inicio"],
  ["Servicios", "#servicios"],
  ["Vuelve (Agendamiento)", "#soluciones"],
  ["Portafolio", "#portafolio"],
  ["Proceso", "#proceso"],
  ["Preguntas", "#preguntas"],
];

function Logo() {
  return (
    <a className="brand" href="#inicio" aria-label="Pixel Pro, inicio">
      <svg className="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M5 5h12v12H5zM23 5h12v12H23zM5 23h12v12H5z" fill="#00D4FF" fillOpacity=".85" />
        <path d="M23 23h12v12H23z" fill="#1677FF" />
        <path d="M17 11h6M11 17v6M29 17v6M17 29h6" stroke="#071426" strokeWidth="2" />
      </svg>
      <span>pixel<span className="brand-pro">pro</span></span>
    </a>
  );
}

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduce ? 0 : 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);
      const current = navItems
        .map(([, href]) => href)
        .filter((href) => {
          const element = document.querySelector(href);
          return element && element.getBoundingClientRect().top <= 130;
        })
        .at(-1);
      if (current) setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container nav-inner">
        <Logo />
        <button
          className="mobile-toggle"
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
        <nav id="primary-navigation" className={`nav-links${open ? " mobile-open" : ""}`} aria-label="Navegación principal">
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={active === href ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="button button-primary nav-cta" href="#contacto" onClick={() => setOpen(false)}>
            Cotizar proyecto <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: React.ReactNode; description?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="hero" id="inicio">
      <div className="hero-grid" />
      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.7 }}
        >
          <div className="hero-kicker">Desarrollo web · Sistemas de agendamiento · Apps Android · Software a medida</div>
          <h1>Tecnología a la medida para <span className="gradient-text">ordenar y hacer crecer tu negocio.</span></h1>
          <p>
            Creamos sitios web modernos, sistemas de reservas y herramientas digitales pensadas para la forma real en que trabajas. Sin costos ocultos y con acompañamiento paso a paso.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contacto">Cotizar mi proyecto <ArrowRight size={15} /></a>
            <a className="button button-secondary" href="#planes">Ver planes de agendamiento <MessageCircle size={15} /></a>
          </div>
          <div className="hero-proof">
            <span><Check size={13} /> Pago único por implementación</span>
            <span><Check size={13} /> Sin comisiones por venta o reserva</span>
            <span><Check size={13} /> Dominio y datos siempre a tu nombre</span>
          </div>
        </motion.div>
        <motion.div
          className="hero-art"
          initial={reduce ? false : { opacity: 0, scale: .96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0 : .8, delay: .12 }}
          aria-hidden="true"
        >
          <div className="orb"><div className="orbit"><i className="orbit-dot" /></div></div>
          <div className="float-chip chip-one"><Sparkles size={14} /> Ideas en desarrollo</div>
          <div className="float-chip chip-two"><Zap size={14} /> Soluciones a medida</div>
          <div className="hero-panel">
            <div className="panel-top">
              <div><span className="panel-dots"><i /><i /><i /></span></div>
              <span>pixelpro / solution.ts</span>
              <span className="panel-status"><i /> listo</span>
            </div>
            <div className="code-lines">
              <div className="code-line"><span className="line-number">01</span><span className="code-purple">const</span> idea = <span className="code-cyan">tuNegocio</span>;</div>
              <div className="code-line"><span className="line-number">02</span><span className="code-purple">function</span> crearSolución() {"{"}</div>
              <div className="code-line"><span className="line-number">03</span>&nbsp;&nbsp;<span className="code-blue">diseñar</span>(idea);</div>
              <div className="code-line"><span className="line-number">04</span>&nbsp;&nbsp;<span className="code-blue">desarrollar</span>(conPropósito);</div>
              <div className="code-line"><span className="line-number">05</span>&nbsp;&nbsp;<span className="code-cyan">return</span> crecimiento;</div>
              <div className="code-line"><span className="line-number">06</span>{"}"}</div>
            </div>
            <div className="panel-bottom"><span>✦</span> Tecnología diseñada para resolver problemas reales.</div>
          </div>
        </motion.div>
      </div>
      <div className="hero-bottom" />
    </section>
  );
}

function Services() {
  return (
    <section className="section services-section" id="servicios">
      <div className="container">
        <Reveal><SectionHeading eyebrow="Servicios" title={<>Soluciones digitales pensadas para resolver problemas reales.</>} description="Elige una solución lista para implementar o desarrollamos una herramienta desde cero según tus procesos." /></Reveal>
        <div className="service-grid">
          {services.map(({ number, title, audience, description, features, reference, cta, icon: Icon, id }, index) => (
            <Reveal key={id} delay={index * .07}>
              <article className="service-card">
                <span className="service-index">SERVICIO / {number}</span>
                <div className="service-icon"><Icon size={20} strokeWidth={1.7} /></div>
                <h3>{title}</h3>
                <h4>Para quién es</h4>
                <p>{audience}</p>
                <h4>Descripción</h4>
                <p>{description}</p>
                <h4>Qué incluye</h4>
                <div className="service-features">{features.map((feature) => <span key={feature}><Check size={12} />{feature}</span>)}</div>
                <h4>Referencia comercial</h4>
                <p className="service-reference">{reference}</p>
                <a
                  className="text-link service-cta"
                  href={id === "agendamiento" ? "#planes" : "#contacto"}
                  onClick={id === "agendamiento" ? undefined : () => window.dispatchEvent(new CustomEvent("pixelpro:select-service", { detail: { service: title } }))}
                >
                  {cta} <ArrowRight size={14} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const [month, setMonth] = useState(() => new Date());
  const [selectedDay, setSelectedDay] = useState(() => new Date().getDate());
  const monthStart = new Date(month.getFullYear(), month.getMonth(), 1);
  const monthDays = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const firstWeekday = (monthStart.getDay() + 6) % 7;
  const selectedDate = new Date(month.getFullYear(), month.getMonth(), selectedDay);
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const canGoToPreviousMonth = monthStart > currentMonthStart;
  const monthLabel = month.toLocaleDateString("es-CL", { month: "long", year: "numeric" });
  const isToday = selectedDate.toDateString() === today.toDateString();
  const isTomorrow = selectedDate.toDateString() === new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1).toDateString();
  const selectedLabel = isToday ? "Hoy" : isTomorrow ? "Mañana" : selectedDate.toLocaleDateString("es-CL", { day: "numeric", month: "short" });

  function changeMonth(offset: number) {
    const nextMonth = new Date(month.getFullYear(), month.getMonth() + offset, 1);
    setMonth(nextMonth);
    setSelectedDay(Math.min(selectedDay, new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 0).getDate()));
  }

  return (
    <section className="section booking-section" id="soluciones">
      <div className="container booking-layout">
        <Reveal>
          <div className="booking-copy">
            <span className="eyebrow">Una solución concreta</span>
            <h2>Vuelve: tu web con reservas, <span className="gradient-text">sin pagar mensualidades.</span></h2>
            <p>Tus clientes ven tus servicios y solicitan su hora en línea. La información queda guardada en tu propio Google Sheets y Google Calendar, y el dominio es 100% tuyo.</p>
            <div className="price-card"><span className="price-label">Vuelve · sistema de agendamiento</span><span className="price">Desde $200.000 CLP</span></div>
            <div><a className="button button-primary" href="#planes">Ver planes de Vuelve <ArrowRight size={15} /></a></div>
            <p className="booking-note">Pago único; dominio y hosting se contratan aparte, a tu nombre. La agenda que ves es una demostración visual con datos ficticios; no procesa ni guarda reservas.</p>
          </div>
        </Reveal>
        <Reveal delay={.1}>
          <div className="booking-visual" aria-label="Demostración visual de un calendario de reservas, sin funcionalidad de reserva activa">
            <div className="booking-window">
              <div><div className="window-title">Agenda · Panel de reservas</div><div className="window-caption">Vista de demostración · datos ficticios</div></div>
              <span className="demo-tag">Demo</span>
            </div>
            <div className="booking-body">
              <div>
                <div className="calendar-head">
                  <span>{monthLabel.charAt(0).toLocaleUpperCase("es-CL") + monthLabel.slice(1)}</span>
                  <span className="calendar-controls">
                    <button type="button" aria-label="Mes anterior" disabled={!canGoToPreviousMonth} onClick={() => changeMonth(-1)}><ChevronLeft size={12} /></button>
                    <button type="button" aria-label="Mes siguiente" onClick={() => changeMonth(1)}><ChevronRight size={12} /></button>
                  </span>
                </div>
                <div className="calendar-grid">
                  {["L", "M", "X", "J", "V", "S", "D"].map((day, index) => <span key={`${day}-${index}`} className="weekday">{day}</span>)}
                  {Array.from({ length: firstWeekday }, (_, index) => <span key={`empty-${index}`} aria-hidden="true" />)}
                  {Array.from({ length: monthDays }, (_, index) => {
                    const day = index + 1;
                    const date = new Date(month.getFullYear(), month.getMonth(), day);
                    const dateIsPast = date < todayStart;
                    const available = !dateIsPast && day % 3 !== 0;
                    return (
                      <button
                        key={day}
                        type="button"
                        className={`${selectedDay === day ? "selected" : ""}${available ? " available" : ""}`}
                        aria-label={`${day} de ${month.toLocaleDateString("es-CL", { month: "long" })}${available ? ", disponible" : ""}`}
                        aria-pressed={selectedDay === day}
                        disabled={dateIsPast}
                        onClick={() => setSelectedDay(day)}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="slots-column">
                <div className="slots-title">Horas disponibles · {selectedLabel}</div>
                <div className="slot chosen">09:00 — 09:30</div><div className="slot">10:00 — 10:30</div><div className="slot">11:30 — 12:00</div>
              </div>
            </div>
            <div className="demo-footer">Ejemplo visual con datos ficticios. No se realizan ni almacenan reservas.</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Plans() {
  function selectPlan(name: string, price: string) {
    window.dispatchEvent(new CustomEvent("pixelpro:select-plan", {
      detail: { name, price },
    }));
  }

  return (
    <section className="section plans-section" id="planes">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Vuelve · Planes"
            title={<>Elige el plan Vuelve <span className="gradient-text">que se ajusta a tu negocio.</span></>}
            description="Los tres planes tienen pago único por implementación. Tus reservas viven en tu propio Google Sheets y Google Calendar, y el dominio y el hosting quedan a tu nombre."
          />
        </Reveal>
        <div className="plans-grid">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <article className={`plan-card${plan.featured ? " featured" : ""}`}>
                {plan.badge ? <span className="plan-badge">{plan.badge}</span> : null}
                <h3>{plan.name}</h3>
                <p className="plan-tagline">{plan.tagline}</p>
                <div className="plan-price">{plan.price}<span> CLP · pago único</span></div>
                <ul className="plan-features">
                  {plan.features.map((feature) => <li key={feature}><Check size={13} />{feature}</li>)}
                </ul>
                {plan.note ? <p className="plan-note">{plan.note}</p> : null}
                <a
                  className={`button ${plan.featured ? "button-primary" : "button-secondary"}`}
                  href="#contacto"
                  onClick={() => selectPlan(plan.name, plan.price)}
                >
                  Quiero el plan {plan.name} <ArrowRight size={15} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="plans-extra">
            <div><h4>Incluido en todos los planes</h4><p>Un mes de mantenimiento y cambios sin costo después de la entrega. Pasado ese mes, los cambios se cotizan según lo que necesites.</p></div>
            <div><h4>Lo que se paga aparte, a tu nombre</h4><p>Dominio .cl ≈ $11.800 al año y hosting ≈ $64.000–$76.000 al año (valores referenciales con IVA, según el proveedor). Los contratas tú y te acompañamos en el proceso.</p></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const reasons: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Layers3, title: "A tu medida, no enlatado", detail: "Diseñamos la solución a partir de tus procesos y necesidades reales." },
  { icon: ShieldCheck, title: "Propiedad total", detail: "El dominio, los datos y las cuentas quedan a tu nombre." },
  { icon: MessageCircle, title: "Explicado en simple", detail: "Trato directo con quien desarrolla, sin intermediarios ni letra chica." },
  { icon: Zap, title: "Soporte post-entrega", detail: "Te acompañamos durante 30 días después de entregar el proyecto." },
];

function Difference() {
  return (
    <section className="section difference-section">
      <div className="container difference-layout">
        <Reveal>
          <div className="difference-intro">
            <span className="eyebrow">La diferencia Pixel Pro</span>
            <h2>Trato directo, plazos claros y <span className="gradient-text">tecnología sin complicaciones.</span></h2>
            <p>Hablas directamente con quien desarrolla tu proyecto: sin intermediarios ni letra chica. Definimos el alcance y los plazos contigo, y te explicamos cada paso en simple.</p>
            <a className="text-link" href="#contacto">Conversemos sobre tu idea <ArrowRight size={14} /></a>
          </div>
        </Reveal>
        <div className="difference-grid">
          {reasons.map(({ icon: Icon, title, detail }, index) => (
            <Reveal key={title} delay={index * .05}>
              <article className="difference-item"><div className="difference-icon"><Icon size={17} /></div><div><h3>{title}</h3><p>{detail}</p></div></article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectArt({ image, imageAlt, visual }: { image: string; imageAlt: string; visual: string }) {
  return (
    <div className={`project-art ${visual}`}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 760px) 100vw, 33vw"
        className="project-image"
        unoptimized
      />
    </div>
  );
}

function Portfolio() {
  return (
    <section className="section portfolio-section" id="portafolio">
      <div className="container">
        <Reveal><SectionHeading eyebrow="Proyectos" title={<>Soluciones que cobran <span className="gradient-text">vida en cada proyecto.</span></>} description="Conoce proyectos de agendamiento y aplicaciones Android, además de un sitio y plataforma de gestión actualmente en desarrollo." /></Reveal>
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index * .07}>
              <article className="project-card">
                <a className="project-preview" href={project.image} target="_blank" rel="noreferrer" aria-label={`Ver imagen de ${project.name} en una nueva pestaña`}>
                  <ProjectArt visual={project.visual} image={project.image} imageAlt={project.imageAlt} />
                  <span className="project-preview-label">Ver imagen <ArrowUpRight size={12} /></span>
                </a>
                <div className="project-meta"><span className="project-category">{project.category}</span><span className="concept-tag">{project.kind}</span></div>
                <div className="project-info">
                  <h3>{project.name}</h3>
                  <dl className="project-story">
                    <div><dt>El desafío</dt><dd>{project.challenge}</dd></div>
                    <div><dt>La solución</dt><dd>{project.solution}</dd></div>
                    <div><dt>Resultado</dt><dd>{project.result}</dd></div>
                  </dl>
                  <div className="project-tech">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="nosotros">
      <div className="container about-layout">
        <Reveal>
          <div className="about-copy">
            <span className="eyebrow">Sobre Pixel Pro</span>
            <h2>Construimos tecnología para <span className="gradient-text">tu forma de trabajar.</span></h2>
            <p>Pixel Pro desarrolla sitios web, sistemas de agendamiento, apps Android y software a medida para negocios y proyectos de distintos tamaños.</p>
            <p>Conversamos directamente, acordamos una propuesta clara y te acompañamos desde la primera idea hasta la entrega.</p>
          </div>
        </Reveal>
        <Reveal delay={.1}>
          <div className="about-visual" aria-hidden="true">
            <div className="about-square" />
            <div className="about-center"><Code2 size={40} strokeWidth={1.2} /></div>
            <div className="about-pill pill-a"><Layers3 size={13} /> Diseño digital</div>
            <div className="about-pill pill-b"><Zap size={13} /> Desarrollo</div>
            <div className="about-pill pill-c"><MousePointer2 size={13} /> Experiencia</div>
            <div className="about-pill pill-d"><Sparkles size={13} /> Innovación útil</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const steps = [
  ["01", "Conversamos", "Nos cuentas qué necesitas resolver y cómo trabajas hoy."],
  ["02", "Propuesta clara", "Definimos alcance, etapas, plazos y costo antes de comenzar."],
  ["03", "Diseño y desarrollo", "Construimos y revisamos contigo la solución acordada."],
  ["04", "Entrega y capacitación", "Te entregamos el proyecto y te mostramos cómo usarlo."],
];

function Process() {
  return (
    <section className="section process-section" id="proceso">
      <div className="container">
        <Reveal><SectionHeading eyebrow="Proceso" title={<>Un proceso simple, <span className="gradient-text">de principio a fin.</span></>} description="Cuatro pasos para avanzar con claridad desde la primera conversación hasta la entrega." /></Reveal>
        <div className="process-grid">
          {steps.map(([number, title, description], index) => (
            <Reveal key={number} delay={index * .06}>
              <article className="process-step"><span className="process-number">{number}</span><h3>{title}</h3><p>{description}</p></article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [active, setActive] = useState<number | null>(0);
  return (
    <section className="section faq-section" id="preguntas">
      <div className="container faq-layout">
        <Reveal><div><span className="eyebrow">Preguntas frecuentes</span><h2 style={{ margin: "18px 0", fontSize: "clamp(36px,4vw,50px)", lineHeight: 1.08, letterSpacing: "-.05em" }}>Resolvemos tus <span className="gradient-text">dudas.</span></h2><p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.8 }}>¿Tienes otra pregunta? Estamos disponibles para conversar sobre tu proyecto.</p><a className="text-link" href="#contacto">Escríbenos <ArrowRight size={14} /></a></div></Reveal>
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const expanded = active === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div className="faq-item" key={faq.question}>
                <button className="faq-question" type="button" aria-expanded={expanded} aria-controls={panelId} onClick={() => setActive(expanded ? null : index)}>
                  {faq.question}<Plus size={16} />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && <motion.div id={panelId} className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .22 }}><p>{faq.answer}</p></motion.div>}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.contactEmail);
      setCopyStatus("Correo copiado.");
    } catch {
      setCopyStatus("No se pudo copiar automáticamente. Selecciona y copia el correo.");
    }
  }

  return (
    <section className="section contact-section" id="contacto">
      <div className="container contact-layout">
        <Reveal>
          <div className="contact-copy">
            <span className="eyebrow">Hablemos</span>
            <h2>Hablemos de <span className="gradient-text">tu proyecto.</span></h2>
            <p>Cuéntanos qué necesitas resolver y te responderemos en menos de 24 horas hábiles con una orientación clara.</p>
            <a className="contact-channel" href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hola, quiero conversar sobre un proyecto.")}`} target="_blank" rel="noreferrer">
              <span className="channel-icon"><MessageCircle size={18} /></span>
              <span><span className="channel-label">WhatsApp Business</span><span className="channel-value">+56 9 2056 8354</span></span>
              <ArrowUpRight size={14} color="var(--cyan)" />
            </a>
            <a className="contact-channel" href={`mailto:${siteConfig.contactEmail}`}>
              <span className="channel-icon"><Mail size={18} /></span>
              <span><span className="channel-label">Correo electrónico</span><span className="channel-value">{siteConfig.contactEmail}</span></span>
              <ArrowUpRight size={14} color="var(--cyan)" />
            </a>
            <button className="text-link copy-email" type="button" onClick={copyEmail}>
              <Copy size={14} /> Copiar correo
            </button>
            {copyStatus && <p className="copy-status" role="status">{copyStatus}</p>}
          </div>
        </Reveal>
        <Reveal delay={.08}><ContactForm /></Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-about"><Logo /><p>Sitios web, agendamiento, apps Android y software a medida para resolver problemas reales.<br />Contacto: {siteConfig.contactName}</p></div>
          <div className="footer-column"><h3>Explora</h3><a href="#servicios">Servicios</a><a href="#portafolio">Portafolio</a><a href="#proceso">Proceso</a><a href="#preguntas">Preguntas</a></div>
          <div className="footer-column"><h3>Servicios</h3><a href="#servicios">Diseño web</a><a href="#soluciones">Vuelve · Agendamiento</a><a href="#servicios">Aplicaciones Android</a><a href="#servicios">Software a medida</a></div>
          <div className="footer-column"><h3>Contacto y redes</h3><a href="#contacto">Cotizar proyecto</a><a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a><span>WhatsApp: +56 9 2056 8354</span><div className="footer-social-placeholder">Redes sociales · Próximamente</div></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Pixel Pro. Todos los derechos reservados.</span><a href="/privacidad">Aviso de privacidad</a></div>
      </div>
    </footer>
  );
}

export function Site() {
  return (
    <>
      <Header />
      <main>
        <Hero /><Services /><Booking /><Plans /><Difference /><Portfolio /><About /><Process /><FAQ /><Contact />
      </main>
      <Footer />
    </>
  );
}
