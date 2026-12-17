import { ScrollReveal } from "@/components/ScrollReveal";

const technologies = [
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "GraphQL", category: "API" },
];

/** A ruled index of the stack: big names, quiet categories, lit in sequence as they enter. */
const TechStack = () => {
  return (
    <section className="lx-section lx-paper">
      <div className="lx-wrap">
        <ScrollReveal className="lx-intro">
          <h2 className="lx-h2 mb-6">Technology Stack</h2>
          <p className="lx-lede mx-auto max-w-[48ch]">
            We use cutting-edge technologies to build scalable, performant applications
          </p>
        </ScrollReveal>

        <ul className="mx-auto grid max-w-[1000px] grid-cols-1 border-t border-black/10 sm:grid-cols-2">
          {technologies.map((tech, index) => (
            <ScrollReveal
              as="li"
              key={tech.name}
              animation="fade"
              delay={index * 60}
              className="group flex items-baseline justify-between gap-6 border-b border-black/10 py-6 sm:odd:pr-8 sm:even:pl-8"
            >
              <span className="font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold tracking-[-0.035em] transition-colors duration-500 group-hover:text-[var(--cobalt)]">
                {tech.name}
              </span>
              <span className="lx-muted text-[14px]">{tech.category}</span>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TechStack;
