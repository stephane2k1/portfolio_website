import FadeIn from "./FadeIn";
import ScrollFadeArea from "./ScrollFadeArea";

const projects = [
  {
    name: "Question Tracker",
    description:
      "A full-stack exam question tracker for MCAT/USMLE prep. Users log, review, and analyze practice questions across persistent sessions. Includes CI/CD via GitHub Actions and Firebase Hosting.",
    tags: ["React 18", "Firebase", "Firestore", "GitHub Actions"],
    href: "https://github.com/StephaneK123",
  },
  {
    name: "Loan Mate",
    description:
      "A multi-portal loan management system with dual admin and borrower interfaces. Granular RBAC across dashboard, loans, payments, documents, chat, and notifications.",
    tags: ["Next.js 16", "React 19", "Shadcn/UI", "Radix"],
    href: "https://github.com/StephaneK123",
  },
  {
    name: "SpendTrails",
    description:
      "A fintech MVP built in 3 months as part of a 2-person team. Linked bank accounts via Plaid, tracked spending, shipped across web and mobile.",
    tags: ["React Native", "Ruby on Rails", "Plaid", "Next.js"],
    href: "https://github.com/StephaneK123",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-8 md:py-[2.667rem]">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <p className="text-xs font-semibold tracking-wider uppercase text-accent mb-2">
            Projects
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-10">
            Things I've built
          </h2>
        </FadeIn>

        <ScrollFadeArea aria-label="Projects">
          <div className="space-y-4">
            {projects.map((project, i) => (
              <FadeIn key={project.name} delay={i * 80}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-border bg-card p-5 hover:border-accent/30 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-muted-dark group-hover:text-accent transition-colors"
                    >
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-muted-dark bg-background rounded px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              </FadeIn>
            ))}
          </div>
        </ScrollFadeArea>
      </div>
    </section>
  );
}
