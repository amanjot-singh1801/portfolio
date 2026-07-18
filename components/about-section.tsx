const skills = ["C++", "Java", "Python", "JavaScript", "TypeScript", "React.js", "Next.js", "Node.js", "Express.js", "Redux", "Tailwind CSS", "SQL", "MongoDB", "Redis", "Kafka", "LangChain", "RAG", "AWS", "Docker", "Kubernetes"];

export function AboutSection() {
  return (
    <section className="grid gap-8 rounded-[2rem] border border-slate-800/80 bg-slate-900/70 p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
          About
        </p>
        <h3 className="mt-3 text-2xl font-semibold text-white">I build reliable software with modern tools and strong engineering habits.</h3>
      </div>
      <div className="space-y-4 text-slate-400">
        <p>
          I am a full stack developer with experience building scalable backend systems, frontend interfaces, AI-enabled applications, and production-focused web products.
        </p>
        <p>
          My background blends system design, API development, performance optimization, and modern frontend engineering, with a focus on delivering maintainable and impactful solutions.
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          {skills.map((skill) => (
            <span key={skill} className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-sm text-slate-300">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
