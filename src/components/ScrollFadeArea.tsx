"use client";

import { ReactNode, UIEvent, useState } from "react";

type ScrollFadeAreaProps = {
  "aria-label": string;
  children: ReactNode;
};

export default function ScrollFadeArea({
  "aria-label": ariaLabel,
  children,
}: ScrollFadeAreaProps) {
  const [hasScrolled, setHasScrolled] = useState(false);

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    setHasScrolled(event.currentTarget.scrollTop > 0);
  }

  return (
    <div
      aria-label={ariaLabel}
      className="max-h-[70vh] overflow-y-auto overscroll-y-auto pr-3"
      onScroll={handleScroll}
      role="region"
      tabIndex={0}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none sticky top-0 z-10 -mb-3 h-3 bg-gradient-to-b from-black/20 via-black/5 to-transparent transition-opacity duration-300 ${
          hasScrolled ? "opacity-100" : "opacity-0"
        }`}
      />
      {children}
    </div>
  );
}
