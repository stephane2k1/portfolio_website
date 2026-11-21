import FadeIn from "./FadeIn";
import ScrollFadeArea from "./ScrollFadeArea";

const skillGroups = [
  {
    label: "Frontend",
    items: [
      "React",
      "React Native",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn/UI",
      "Radix",
      "HTML",
      "CSS",
      "JavaScript",
      "Shopify Liquid",
    ],
  },
  {
    label: "Backend",
    items: [
      "Ruby on Rails",
      "Node.js",
      "REST APIs",
      "PostgreSQL",
      "SQL",
      "Firebase",
      "Firestore",
      "Java",
      "C",
      "C++",
      "Android Development",
    ],
  },
  {
    label: "Building Automation",
    items: ["Niagara4", "Distech GFX", "Ladder Logic", "N4 Wiresheet"],
  },
  {
    label: "DevOps & Tooling",
    items: [
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "Vercel",
      "Firebase Hosting",
      "Git",
      "Playwright",
      "Vitest",
    ],
  },
  {
    label: "Integrations & Concepts",
    items: [
      "Plaid",
      "OAuth2",
      "OOP",
      "Data Structures",
      "Algorithms",
      "Software Engineering",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-8 md:py-[2.667rem]">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <p className="text-xs font-semibold tracking-wider uppercase text-accent mb-2">
            Skills
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-10">
            What I work with
          </h2>
        </FadeIn>

        <ScrollFadeArea aria-label="Skills">
          <div className="space-y-8">
            {skillGroups.map((group, i) => (
              <FadeIn key={group.label} delay={i * 100}>
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-foreground hover:border-accent hover:text-accent transition-colors cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </ScrollFadeArea>
      </div>
    </section>
  );
}
