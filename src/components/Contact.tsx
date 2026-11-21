import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-8 md:py-[2.667rem]">
      <div className="mx-auto max-w-lg text-center">
        <FadeIn>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Let's work together.
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <p className="text-sm text-muted leading-relaxed mb-8">
            If you're building something and need someone who can own the full
            stack — from schema design to deployed UI — reach out.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="mailto:katendestephane2001@gmail.com"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background hover:opacity-90 transition-opacity w-full sm:w-auto"
            >
              Email me
            </a>
            <a
              href="https://www.linkedin.com/in/skatende"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-card transition-colors w-full sm:w-auto"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/StephaneK123"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-card transition-colors w-full sm:w-auto"
            >
              GitHub
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
