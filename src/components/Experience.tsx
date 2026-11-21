import FadeIn from "./FadeIn";
import ScrollFadeArea from "./ScrollFadeArea";

const experiences = [
  {
    company: "MUJ Digital Ltd",
    role: "Junior Full-Stack Engineer",
    period: "Jan 2026 – Mar 2026",
    bullets: [
      "Built an API-only Rails backend serving both web and mobile clients from a single codebase.",
      "Built a Shopify Liquid-powered website builder that rendered server-side templates from JSON configs.",
      "Developed a React Native app consuming the Rails API with feature parity across iOS and Android.",
      "Diagnosed and resolved production API defects, extending endpoints without breaking existing behavior.",
      "Shipped a fintech MVP (SpendTrails) across web and mobile in 3 months as a 2-person engineering team.",
    ],
  },
  {
    company: "HTS & Control Technologies",
    role: "HVAC Software Engineer",
    period: "Feb 2022 – Jan 2026",
    bullets: [
      "Led 15+ projects end-to-end as tech lead — from requirements through deployment and client training.",
      "Built real-time cloud databases delivering live analytics across 3+ million sq ft of managed building space.",
      "Designed mobile-friendly UI dashboards giving operators visual control over connected HVAC equipment.",
      "Translated sequence-of-operations requirements into control logic using Java, Ladder Logic, and N4 Wiresheet.",
      "Integrated AI-capable alarm, lighting, access control, and camera systems with real-time intrusion detection.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-8 md:py-[2.667rem]">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <h2 className="text-sm font-semibold tracking-wide text-accent mb-6">
            Experience — Where I&apos;ve worked
          </h2>
        </FadeIn>

        <ScrollFadeArea aria-label="Work experience">
          <div className="flex flex-col gap-12">
            {experiences.map((exp, i) => (
              <FadeIn key={exp.company} delay={i * 100}>
                <div>
                  <div className="mb-3">
                    <h3 className="text-base font-semibold">{exp.company}</h3>
                    <p className="text-sm text-muted">{exp.role}</p>
                    <p className="text-sm text-muted-dark">{exp.period}</p>
                  </div>
                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, j) => (
                      <li
                        key={j}
                        className="text-sm text-muted leading-relaxed pl-4 relative"
                      >
                        <span className="absolute left-0 top-2 h-1 w-1 rounded-full bg-muted-dark" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </ScrollFadeArea>
      </div>
    </section>
  );
}
