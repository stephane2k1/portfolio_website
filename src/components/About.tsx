import FadeIn from "./FadeIn";

const stats = [
  { number: "15", suffix: "+", text: "Projects led end-to-end at HTS" },
  {
    number: "3",
    suffix: "M+",
    text: "Square feet of building systems managed via real-time dashboards",
  },
  {
    number: "4",
    suffix: "yrs",
    text: "Professional engineering experience across IoT and web",
  },
];

const education = {
  school: "Vermont Technical College",
  location: "Randolph, VT",
  period: "May 2019 – May 2023",
  degree: "B.S. in Computer Software Engineering",
};

export default function About() {
  return (
    <section id="about" className="px-6 py-8 md:py-[2.667rem]">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <p className="text-xs font-semibold tracking-wider uppercase text-accent mb-2">
            About
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-10">
            A bit about me
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-10">
          <div className="space-y-3">
            <FadeIn delay={50}>
              <p className="text-sm text-muted leading-relaxed">
                I'm Stephane Katende, a software engineer based in Vermont with
                a B.S. in Computer Software Engineering from Vermont Technical
                College. I've spent the last four years building across IoT
                building systems and fintech web products.
              </p>
            </FadeIn>
            <FadeIn delay={100}>
              <p className="text-sm text-muted leading-relaxed">
                At HTS & Control Technologies, I led 15+ projects as tech lead.
                At MUJ Digital, I helped ship a fintech MVP in 3 months across
                web and mobile as a 2-person team.
              </p>
            </FadeIn>
            <FadeIn delay={150}>
              <p className="text-sm text-muted leading-relaxed">
                Outside of work I'm studying Data Structures & Algorithms and
                building personal projects.
              </p>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="rounded-xl border border-border bg-card p-4 mt-4">
                <p className="text-xs font-semibold tracking-wider uppercase text-accent mb-1">
                  Education
                </p>
                <p className="text-sm font-medium">{education.degree}</p>
                <p className="text-sm text-muted">{education.school}</p>
                <p className="text-xs text-muted-dark">
                  {education.location} | {education.period}
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="flex flex-col gap-3">
            {stats.map((stat, i) => (
              <FadeIn key={stat.text} delay={i * 100}>
                <div className="rounded-xl border border-border bg-card p-4">
                  <p className="text-2xl font-bold tracking-tight">
                    {stat.number}
                    <span className="text-accent">{stat.suffix}</span>
                  </p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    {stat.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
