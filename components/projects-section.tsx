const projects = [
  {
    title: "Prompt-AI",
    tech: "Next.js, TypeScript, NextAuth, MongoDB, LangChain, OpenRouter, Tavily",
    description:
      "Built a production-style AI chat SaaS with secure authentication, workspace-based multi-project organization, persistent chat history, streaming responses, and agentic web search.",
    github: "https://github.com/amanjot-singh1801/Prompt-AI",
    live: "https://prompt-ai-sand.vercel.app",
  },
  {
    title: "StudyNotion",
    tech: "MERN Stack, React.js, Redux, Express.js, Node.js, Tailwind CSS, Cloudinary",
    description:
      "Implemented role-based authentication with OTP verification, JWT sessions, and a scalable MVC-based REST API with Cloudinary-powered media delivery.",
    github: "https://github.com/amanjot-singh1801/StudyNotion-",
    live: "https://study-notion-frontend-rosy.vercel.app",
  },
  {
    title: "Code-Together",
    tech: "React.js, Node.js, Socket.IO, Express.js, Real-time Collaboration",
    description:
      "Built a real-time collaborative coding platform that enables shared coding sessions, live synchronization, and a seamless collaborative experience for developers.",
    github: "https://github.com/amanjot-singh1801/Code-Together",
    live: "https://code-sync.codersgyan.com/",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="space-y-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
          Projects
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          Featured work spanning AI products, full stack systems, and developer experience.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7">
            <h3 className="text-xl font-semibold text-slate-100">{project.title}</h3>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-cyan-400">{project.tech}</p>
            <p className="mt-3 text-slate-400">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={project.github} target="_blank" rel="noreferrer" className="text-sm font-medium text-cyan-400 hover:text-cyan-300">
                GitHub
              </a>
              {project.live ? (
                <a href={project.live} target="_blank" rel="noreferrer" className="text-sm font-medium text-cyan-400 hover:text-cyan-300">
                  Live Demo
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
