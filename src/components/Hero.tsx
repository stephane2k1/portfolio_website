import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-6 pt-20">
      <div className="mx-auto w-full max-w-3xl">
        <FadeIn>
          <div className="flex items-center gap-2 mb-6">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-xs font-medium tracking-wider uppercase text-muted">
              Available for new roles
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
            Building software that <span className="text-accent">works</span>.
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="mt-4 text-muted leading-relaxed max-w-xl">
            I'm Stephane Katende — a full-stack software engineer. I ship clean,
            maintainable products from API to UI.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="mt-8 flex gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background hover:opacity-90 transition-opacity"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-card transition-colors"
            >
              Get in touch
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
