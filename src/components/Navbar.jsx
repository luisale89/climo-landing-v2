import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ExternalLink,
  Menu,
  X,
  ChevronDown,
  Wind,
  Building2,
} from "lucide-react";
import { trackEvent } from "../utils/analytics";
import ClimoLogo from "./ClimoLogo";
import "../styles/navbar.css";

const SOLUTIONS_MENU = [
  {
    to: "/flotas",
    label: "1. Gestión de Flotas HVAC",
    desc: "Control IoT, ahorro energético y mantenimiento predictivo multisede",
    icon: Wind,
    tone: "teal",
  },
  {
    to: "/caas",
    label: "2. Climatización por Uso (CaaS)",
    desc: "Climatización administrada por uso para locales en alquiler",
    icon: Building2,
    tone: "purple",
  },
];

const ROUTE_NAV_CONFIG = {
  home: {
    links: [
      { id: "nosotros", href: "#nosotros", label: "Nosotros" },
      { id: "servicios", href: "#servicios", label: "Servicios" },
      { id: "contacto", href: "#contacto", label: "Contacto" },
    ],
    ctaLabel: "Agendar diagnóstico",
    mobileCtaLabel: "Agendar diagnóstico",
    ctaHref: "#contacto",
  },
  flotas: {
    links: [
      { id: "tecnologia", href: "#tecnologia", label: "Tecnología IoT" },
      { id: "modelos", href: "#modelos", label: "Servicios" },
      { id: "precios", href: "#precios", label: "Precios" },
      { id: "roi", href: "#roi", label: "Calculadora ROI" },
    ],
    ctaLabel: "Solicitar Demo",
    mobileCtaLabel: "Solicitar Demo Piloto",
    ctaHref: "#contacto",
  },
  caas: {
    links: [
      { id: "como-funciona", href: "#como-funciona", label: "Cómo funciona" },
      { id: "comparativa", href: "#comparativa", label: "Comparativa" },
      { id: "beneficios", href: "#beneficios", label: "Beneficios" },
      { id: "precios", href: "#precios", label: "Precios" },
    ],
    ctaLabel: "Evaluar locales",
    mobileCtaLabel: "Solicitar piloto de 6 meses",
    ctaHref: "#contacto",
  },
};

export default function Navbar() {
  const { pathname } = useLocation();
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const [solutionsMenuPath, setSolutionsMenuPath] = useState(null);
  const dropdownRef = useRef(null);

  const mobileMenuOpen = mobileMenuPath === pathname;
  const solutionsOpen = solutionsMenuPath === pathname;

  const setMobileMenuOpen = (valueOrUpdater) => {
    setMobileMenuPath((prev) => {
      const isOpen = prev === pathname;
      const next =
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(isOpen)
          : valueOrUpdater;
      return next ? pathname : null;
    });
  };

  const setSolutionsOpen = (valueOrUpdater) => {
    setSolutionsMenuPath((prev) => {
      const isOpen = prev === pathname;
      const next =
        typeof valueOrUpdater === "function"
          ? valueOrUpdater(isOpen)
          : valueOrUpdater;
      return next ? pathname : null;
    });
  };

  const routeKey = pathname.startsWith("/flotas")
    ? "flotas"
    : pathname.startsWith("/caas")
      ? "caas"
      : "home";

  const navConfig = ROUTE_NAV_CONFIG[routeKey];
  const sectionIdsKey = navConfig.links.map((l) => l.id).join(",");

  useEffect(() => {
    if (!solutionsOpen) return;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSolutionsMenuPath(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSolutionsMenuPath(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [solutionsOpen]);

  useEffect(() => {
    const sectionIds = sectionIdsKey ? sectionIdsKey.split(",") : [];
    let frameId = null;

    const updateNavState = () => {
      frameId = null;
      const y = window.scrollY;
      setIsScrolled(y > 12);

      if (y <= 120) {
        setActiveSection("");
        return;
      }

      const triggerY = Math.min(200, window.innerHeight * 0.3);
      let currentId = "";

      for (const id of sectionIds) {
        const sectionEl = document.getElementById(id);
        if (!sectionEl) continue;
        const rect = sectionEl.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          currentId = id;
          break;
        }
      }

      setActiveSection(currentId);
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateNavState);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [sectionIdsKey, pathname]);

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    setSolutionsOpen(false);
    trackEvent("navbar_link_clicked", {
      target_section: sectionId,
      route: pathname,
    });
  };

  const handleSolutionClick = (to) => {
    setSolutionsOpen(false);
    setMobileMenuOpen(false);
    trackEvent("navbar_solution_selected", { target_route: to });
  };

  const handleLoginClick = () => {
    setMobileMenuOpen(false);
    setSolutionsOpen(false);
    trackEvent("login_button_clicked", { location: "navbar", route: pathname });
  };

  return (
    <header className={`header-wrapper ${isScrolled ? "scrolled" : ""}`}>
      <nav className="navbar" aria-label="Navegación principal">
        <div className="container nav-container">
          {/* Zone 1: Brand Lockup */}
          <Link
            to="/"
            className="nav-logo"
            aria-label="CLIMO Inicio"
            onClick={() => {
              setSolutionsOpen(false);
              setMobileMenuOpen(false);
            }}
          >
            <ClimoLogo variant="light" size={32} />
          </Link>

          {/* Zone 2: Dropdown Soluciones + enlaces contextuales */}
          <div className="nav-links">
            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-link nav-dropdown-trigger ${
                  routeKey !== "home" || solutionsOpen ? "active" : ""
                }`}
                aria-expanded={solutionsOpen}
                aria-haspopup="menu"
                onClick={() => setSolutionsOpen((prev) => !prev)}
              >
                <span>
                  {routeKey === "flotas"
                    ? "Flotas"
                    : routeKey === "caas"
                      ? "CaaS"
                      : "Soluciones"}
                </span>
                <ChevronDown
                  size={15}
                  className={`nav-chevron ${solutionsOpen ? "open" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {solutionsOpen && (
                <div
                  className="nav-dropdown-panel"
                  role="menu"
                  aria-label="Soluciones CLIMO"
                >
                  {SOLUTIONS_MENU.map((item) => {
                    const IconComp = item.icon;
                    const isCurrent = pathname.startsWith(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        className={`nav-dropdown-item ${isCurrent ? "current" : ""}`}
                        onClick={() => handleSolutionClick(item.to)}
                      >
                        <span
                          className={`dropdown-icon-box dropdown-icon--${item.tone}`}
                          aria-hidden="true"
                        >
                          <IconComp size={17} />
                        </span>
                        <span className="dropdown-item-copy">
                          <strong>{item.label}</strong>
                          <span>{item.desc}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {navConfig.links.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Zone 3: Acceso App Clientes + CTA principal contextual */}
          <div className="nav-actions">
            <a
              href="https://63b99a7746f437000917e353.tago.run/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-app-btn"
              onClick={handleLoginClick}
            >
              <span>Acceso App Clientes</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>

            <a
              href={navConfig.ctaHref}
              className="btn-cta nav-cta"
              onClick={() => handleNavClick("contacto")}
            >
              <span>{navConfig.ctaLabel}</span>
              <ArrowRight size={16} />
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <div className="container mobile-nav-list">
              <span className="mobile-nav-section-label mono-metric">
                Soluciones CLIMO
              </span>
              {SOLUTIONS_MENU.map((item) => {
                const IconComp = item.icon;
                const isCurrent = pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`mobile-solution-item ${isCurrent ? "current" : ""}`}
                    onClick={() => handleSolutionClick(item.to)}
                  >
                    <span
                      className={`dropdown-icon-box dropdown-icon--${item.tone}`}
                      aria-hidden="true"
                    >
                      <IconComp size={16} />
                    </span>
                    <span className="dropdown-item-copy">
                      <strong>{item.label}</strong>
                      <span>{item.desc}</span>
                    </span>
                  </Link>
                );
              })}

              <div className="mobile-nav-divider" />

              {navConfig.links.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </a>
              ))}

              <a
                href="https://63b99a7746f437000917e353.tago.run/"
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-app-btn"
                onClick={handleLoginClick}
              >
                <span>Acceso App Clientes</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>

              <a
                href={navConfig.ctaHref}
                className="btn-cta mobile-nav-cta"
                onClick={() => handleNavClick("contacto")}
              >
                <span>{navConfig.mobileCtaLabel}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
