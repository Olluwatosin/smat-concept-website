"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu, X, ChevronDown, ArrowRight, Phone, Mail,
  Users, BookOpen, DollarSign, Star, Heart, Briefcase, LayoutGrid,
} from "lucide-react";
import { SERVICES, serviceHref } from "@/lib/services";
import { COMPANY } from "@/lib/company";

const companyLinks = [
  { name: "About Us", icon: Users, href: "/about/", description: "Our story, team & mission" },
  { name: "Goodwill", icon: Heart, href: "/goodwill/", description: "Our commitment to Africa" },
];

const mainLinks = [
  { name: "Portfolio", icon: Briefcase, href: "/portfolio/" },
  { name: "Pricing", icon: DollarSign, href: "/pricing/" },
  { name: "Blog", icon: BookOpen, href: "/blog/" },
  { name: "Testimonials", icon: Star, href: "/testimonials/" },
];

type MenuId = "services" | "company";

/**
 * Accessible disclosure dropdown.
 *
 * The previous version opened on `onMouseEnter` only — the trigger had no
 * onClick, no aria-expanded and no key handler, so keyboard users could reach
 * the button but never open the menu (WCAG 2.1.1, Level A). Hover is now an
 * enhancement layered on top of click/Enter/Space, with Escape to close and
 * focus returned to the trigger.
 */
function NavDropdown({
  id,
  label,
  open,
  onOpen,
  onClose,
  width,
  children,
}: {
  id: MenuId;
  label: string;
  open: boolean;
  onOpen: (id: MenuId) => void;
  onClose: () => void;
  width: string;
  children: React.ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = `nav-${id}-panel`;

  // Close when focus leaves the whole disclosure, so Tab out behaves sanely.
  const handleBlur = (e: React.FocusEvent) => {
    if (!wrapperRef.current?.contains(e.relatedTarget as Node)) onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && open) {
      e.stopPropagation();
      onClose();
      triggerRef.current?.focus();
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={() => onOpen(id)}
      onMouseLeave={onClose}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={panelId}
        onClick={() => (open ? onClose() : onOpen(id))}
        className="flex items-center gap-1.5 text-gray-300 hover:text-[#D4AF37] font-medium transition-colors text-sm py-2"
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Always mounted so the panel can transition both ways in CSS;
          `inert` + visibility keep it out of the tab order when closed. */}
      <div
        id={panelId}
        inert={!open}
        className={`nav-panel absolute top-full mt-3 ${width} rounded-2xl overflow-hidden ${
          open ? "nav-panel-open" : ""
        }`}
        style={{
          background: "rgba(8,11,22,0.97)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(212,175,55,0.2)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 40px rgba(212,175,55,0.08)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default function TechHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setOpenMenu(null), []);

  // One rAF-throttled listener drives both the header background and the
  // progress bar, replacing framer-motion's useScroll/useSpring.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 20);
        setProgress(max > 0 ? Math.min(y / max, 1) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Escape closes the mobile sheet, and the page behind it must not scroll.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      // Keep Tab cycling between the close button and the sheet's links.
      const items = [
        menuButtonRef.current,
        ...(mobileMenuRef.current?.querySelectorAll<HTMLElement>("a, button") ?? []),
      ].filter((el): el is HTMLElement => el !== null);
      const index = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey
        ? index <= 0 ? items.length - 1 : index - 1
        : (index + 1) % items.length;
      e.preventDefault();
      items[next]?.focus();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Dot grid background overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 dot-grid opacity-30" />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#080B16]/95 backdrop-blur-xl border-b border-[rgba(212,175,55,0.2)] shadow-[0_4px_40px_rgba(0,0,0,0.6)]"
            : "bg-transparent backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div
                className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl flex items-center justify-center relative overflow-hidden flex-shrink-0 transition-colors duration-300 group-hover:border-[rgba(212,175,55,0.5)]"
                style={{
                  background: "rgba(212,175,55,0.06)",
                  border: "1px solid rgba(212,175,55,0.25)",
                }}
              >
                <Image src="/mainlogo.png" alt="SMAT Concept" fill className="object-contain p-1.5" sizes="44px" />
              </div>
              <div>
                <p className="font-display text-lg lg:text-xl font-black leading-none text-gold-gradient">
                  SMAT Concept
                </p>
                <p
                  className="text-[10px] lg:text-xs font-medium tracking-wide mt-0.5"
                  style={{ color: "rgba(212,175,55,0.75)" }}
                >
                  {COMPANY.tagline}
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6" aria-label="Main">

              <NavDropdown
                id="services"
                label="Services"
                width="w-[560px] left-1/2 -translate-x-1/2"
                open={openMenu === "services"}
                onOpen={setOpenMenu}
                onClose={closeMenu}
              >
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <p
                      className="text-xs font-semibold uppercase tracking-widest"
                      style={{ color: "rgba(212,175,55,0.8)" }}
                    >
                      What We Build
                    </p>
                    <Link
                      href="/services/"
                      onClick={closeMenu}
                      className="text-xs font-semibold flex items-center gap-1"
                      style={{ color: "#D4AF37" }}
                    >
                      <LayoutGrid className="w-3 h-3" aria-hidden="true" /> All services
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {SERVICES.map((service) => {
                      const Icon = service.icon;
                      return (
                        <Link
                          key={service.slug}
                          href={serviceHref(service.slug)}
                          onClick={closeMenu}
                          className="group flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-[rgba(212,175,55,0.08)]"
                          style={{ background: "rgba(255,255,255,0.02)" }}
                        >
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{
                              background: "rgba(212,175,55,0.1)",
                              border: "1px solid rgba(212,175,55,0.2)",
                            }}
                          >
                            <Icon className="w-4 h-4" style={{ color: "#D4AF37" }} aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors truncate">
                              {service.shortName ?? service.name}
                            </p>
                            <p className="text-xs text-gray-500 truncate">{service.tagline}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
                <div
                  style={{
                    borderTop: "1px solid rgba(212,175,55,0.1)",
                    background: "rgba(212,175,55,0.03)",
                  }}
                  className="px-5 py-3 flex items-center justify-between"
                >
                  <span className="text-xs text-gray-500">Need something custom?</span>
                  <Link
                    href="/contact/"
                    onClick={closeMenu}
                    className="text-xs font-semibold flex items-center gap-1"
                    style={{ color: "#D4AF37" }}
                  >
                    Get a quote <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              </NavDropdown>

              <NavDropdown
                id="company"
                label="Company"
                width="w-56 left-0"
                open={openMenu === "company"}
                onOpen={setOpenMenu}
                onClose={closeMenu}
              >
                <div className="p-3">
                  {companyLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                        className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-[rgba(212,175,55,0.08)]"
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ background: "rgba(212,175,55,0.1)" }}
                        >
                          <Icon className="w-4 h-4" style={{ color: "#D4AF37" }} aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{link.name}</p>
                          <p className="text-xs text-gray-500">{link.description}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </NavDropdown>

              {mainLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-300 hover:text-[#D4AF37] font-medium transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href="/contact/"
                className="btn-gold px-5 py-2.5 rounded-full text-sm font-bold transition-transform hover:scale-105"
              >
                Get Quote
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              ref={menuButtonRef}
              type="button"
              className="lg:hidden p-2 transition-colors"
              style={{ color: "#D4AF37" }}
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>


        {/* Scroll progress bar */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left"
          style={{
            transform: `scaleX(${progress})`,
            background: "linear-gradient(90deg, #D4AF37, #F5D56A)",
          }}
          aria-hidden="true"
        />
      </header>

      {/*
        Mobile Menu — a full-height sheet rather than a drop-down panel. The
        panel version stopped partway down the screen with hero content
        showing underneath and the gold CTA clipped mid-button.
      */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          /* z-40 sits above page content but below the z-50 header, so the
             close button stays reachable while the sheet covers the page. */
          className="mobile-sheet lg:hidden fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain"
            style={{
              background: "rgba(8,11,22,0.99)",
              backdropFilter: "blur(24px)",
              borderTop: "1px solid rgba(212,175,55,0.15)",
            }}
          >
            {/* Bottom padding clears the safe area on notched devices. */}
            <div
              className="max-w-7xl mx-auto px-4 pt-6 space-y-6"
              style={{
                paddingBottom:
                  "max(2.5rem, calc(2.5rem + env(safe-area-inset-bottom, 0px)))",
              }}
            >

              <div>
                <div className="flex items-center justify-between mb-3">
                  <p
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: "rgba(212,175,55,0.8)" }}
                  >
                    Services
                  </p>
                  <Link
                    href="/services/"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-xs font-semibold"
                    style={{ color: "#D4AF37" }}
                  >
                    All services →
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {SERVICES.map((service) => {
                    const Icon = service.icon;
                    return (
                      <Link
                        key={service.slug}
                        href={serviceHref(service.slug)}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 p-3 rounded-xl"
                        style={{
                          background: "rgba(212,175,55,0.05)",
                          border: "1px solid rgba(212,175,55,0.1)",
                        }}
                      >
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: "rgba(212,175,55,0.12)" }}
                        >
                          <Icon className="w-3.5 h-3.5" style={{ color: "#D4AF37" }} aria-hidden="true" />
                        </div>
                        <span className="text-sm font-medium text-white leading-tight">
                          {service.shortName ?? service.name}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div>
                <p
                  className="text-xs font-bold uppercase tracking-widest mb-3"
                  style={{ color: "rgba(212,175,55,0.8)" }}
                >
                  Pages
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    ...companyLinks.map((l) => ({ name: l.name, href: l.href })),
                    ...mainLinks,
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="p-3 rounded-xl text-sm font-medium text-gray-300"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  href="/contact/"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center btn-gold py-3 rounded-xl font-bold"
                >
                  Get a Quote
                </Link>
                <div className="flex justify-center gap-6 text-sm">
                  <a
                    href={`tel:${COMPANY.phone}`}
                    className="flex items-center gap-2 text-gray-400"
                  >
                    <Phone className="w-4 h-4" style={{ color: "#D4AF37" }} aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="flex items-center gap-2 text-gray-400"
                  >
                    <Mail className="w-4 h-4" style={{ color: "#D4AF37" }} aria-hidden="true" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
        </div>
      )}
    </>
  );
}
