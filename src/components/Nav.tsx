"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileVisible, setProfileVisible] = useState(true);
  const [activeSection, setActiveSection] = useState(navLinks[0].href);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const pictures = document.querySelectorAll("[data-profile-picture]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.getClientRects().length > 0) {
            setProfileVisible(entry.isIntersecting);
          }
        }
      },
      { rootMargin: "-72px 0px 0px 0px" },
    );

    pictures.forEach((picture) => observer.observe(picture));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const currentSection = [...navLinks]
        .reverse()
        .find((link) => {
          const section = document.querySelector<HTMLElement>(link.href);
          return section && section.getBoundingClientRect().top <= 140;
        });

      if (currentSection) setActiveSection(currentSection.href);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background border-b border-border shadow-xs"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto max-w-4xl flex items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
            onClick={closeMenu}
          >
            {!profileVisible && (
              <Image
                src="/images/image.jpg"
                alt=""
                width={28}
                height={28}
                sizes="28px"
                className="h-7 w-7 rounded-full object-cover ring-1 ring-border"
              />
            )}
            <span>SK</span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden relative z-50 flex flex-col items-center justify-center w-8 h-8 gap-1.5"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span
              className={`block h-0.5 w-5 bg-foreground rounded transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[5px]" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-foreground rounded transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-foreground rounded transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[5px]" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile navigation popover */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/5 backdrop-blur-[2px] md:hidden"
          onClick={closeMenu}
        >
          <nav
            aria-label="Mobile navigation"
            role="dialog"
            aria-modal="true"
            className="absolute right-4 top-[4.25rem] min-w-48 rounded-2xl border border-border/70 bg-background/75 p-2 shadow-xl backdrop-blur-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={activeSection === link.href ? "location" : undefined}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      activeSection === link.href
                        ? "bg-accent/10 text-accent"
                        : "text-muted hover:bg-accent/5 hover:text-accent"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
