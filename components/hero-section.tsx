const highlights = [
  "Full Stack Developer",
  "React.js & Next.js",
  "Node.js & Express.js",
  "Redis",
  "Docker",
  "Kafka",
  "MySQL",
  "MongoDB",
  "Socket.IO",
  "OOPs",
  "DSA",
  "LLM",
  "LangGraph",
  "REST APIs",
  "AI/GenAI Apps",
];

export function HeroSection() {
  return (
    <section className="grid gap-10 rounded-[2rem] border border-slate-800/80 bg-slate-900/70 p-8 shadow-2xl shadow-black/20 lg:grid-cols-[1.2fr_0.8fr] lg:p-14">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
          Portfolio
        </p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl">
          Hi, I&rsquo;m <span className="text-cyan-400">Amanjot Singh</span> — building scalable products and AI-powered experiences.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          I am a full stack developer focused on building modern web applications, robust backend systems, and production-ready AI solutions with clean architecture and strong user experience.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-slate-700 px-5 py-3 font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            Contact Me
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
          Core strengths
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {highlights.map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-sm text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
        <p className="mt-6 text-sm leading-7 text-slate-400">
          My work spans frontend, backend, microservices, RAG systems, and collaborative tools that improve reliability and speed for users and teams.
        </p>
      </div>
    </section>
  );
}
