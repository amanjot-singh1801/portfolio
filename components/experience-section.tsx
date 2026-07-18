const experiences = [
  {
    company: "RSK IT Solutions",
    role: "Full Stack Developer",
    period: "Feb 2025 – Present",
    highlights: [
      "Designed scalable microservices with Node.js, Express.js, and Kafka for low-latency integrations with external APIs.",
      "Built the SharePoint RAG Helper to enable contextual AI responses and reduce manual document lookup time significantly.",
      "Implemented a role-based access control system with hierarchical permissions, role groups, and multi-organization identity management.",
      "Developed backend-driven frontend architecture with TypeScript and React.js to reduce duplication and streamline route-to-component mappings.",
      "Created a Chrome extension with Server-Sent Events and OAuth 2.0 for real-time fleet tracking and lower API usage.",
    ],
  },
  {
    company: "Fortec Web Solutions",
    role: "Software Engineer Intern",
    period: "Jul 2024 – Dec 2024",
    highlights: [
      "Improved application performance by reducing Docker image size from 1GB to 200MB.",
      "Built reusable React.js components and improved state management with React-Redux.",
      "Implemented scalable RESTful APIs in Node.js and followed SOLID principles for maintainable architecture.",
    ],
  },
];

const education = [
  {
    institution: "PCTE Group of Institutes",
    title: "Master of Computer Application",
    period: "Sep 2022 – Jul 2024",
    detail: "CGPA: 8.08/10",
  },
  {
    institution: "SCD Government College",
    title: "Bachelor of Computer Application",
    period: "Nov 2019 – Jul 2022",
    detail: "Graduated with 80%",
  },
];

export function ExperienceSection() {
  return (
    <section className="grid gap-8 rounded-[2rem] border border-slate-800/80 bg-slate-900/70 p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
          Experience
        </p>
        <div className="mt-6 space-y-6">
          {experiences.map((item) => (
            <div key={item.company} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                <span className="text-sm text-cyan-400">{item.period}</span>
              </div>
              <p className="mt-2 text-sm font-medium text-slate-300">{item.company}</p>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-400">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
          Education
        </p>
        <div className="mt-6 space-y-4">
          {education.map((item) => (
            <div key={item.institution} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm font-medium text-slate-300">{item.institution}</p>
              <p className="mt-2 text-sm text-slate-400">{item.period}</p>
              <p className="mt-2 text-sm text-cyan-400">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Achievements
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-400">
            <li>• Solved 600+ DSA problems on LeetCode and GeeksforGeeks.</li>
            <li>• Secured second place in the college DSA competition.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
