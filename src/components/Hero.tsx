"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";
import Image from "next/image";

export default function Hero() {
  const [showContact, setShowContact] = useState(false);

  return (
    <section className="min-h-[90svh] flex items-center px-6 pt-20 pb-16 sm:py-24">
      <div className="mx-auto w-full max-w-3xl text-center sm:text-left">
        {/* Photo container */}
        <FadeIn>
          <div className="flex justify-center sm:justify-start mb-8">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-border shadow-md bg-card">
              <Image
                src="/images/image.jpg"
                alt="Stephane Katende"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 640px) 192px, 224px"
              />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={50}>
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-6">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-xs font-medium tracking-wider uppercase text-muted">
              Available for new roles
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
            Building software that <span className="text-accent">works</span>.
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="mt-4 text-muted leading-relaxed max-w-xl mx-auto sm:mx-0">
            I'm Stephane Katende — a full-stack software engineer. I ship clean,
            maintainable products from API to UI.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="mt-8 flex flex-col sm:flex-row items-center sm:items-start gap-3 justify-center sm:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background hover:opacity-90 transition-opacity w-full sm:w-auto"
            >
              View my work
            </a>

            {/* Get in touch button + dropdown */}
            <div className="relative w-full sm:w-auto">
              <button
                onClick={() => setShowContact(!showContact)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-card transition-colors w-full sm:w-auto"
              >
                Get in touch
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-200 ${showContact ? "rotate-180" : ""}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {showContact && (
                <div className="absolute left-0 sm:left-0 right-0 sm:right-auto mt-2 w-full sm:w-56 rounded-xl border border-border bg-background shadow-lg p-2 z-50">
                  <a
                    href="mailto:stephane.katende@gmail.com"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground hover:bg-card transition-colors"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-muted shrink-0"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span>Email</span>
                  </a>
                  <a
                    href="https://wa.me/18027526332"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground hover:bg-card transition-colors"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-muted shrink-0"
                    >
                      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z" />
                      <path d="M14 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z" />
                      <path d="M9.5 13.5c.5 1 1.5 2 2.5 2s2-.5 2.5-2" />
                    </svg>
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="#contact"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground hover:bg-card transition-colors"
                    onClick={() => setShowContact(false)}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-muted shrink-0"
                    >
                      <path d="M8 9h8" />
                      <path d="M8 13h6" />
                      <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-5 3v-3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" />
                    </svg>
                    <span>Connect with me</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
