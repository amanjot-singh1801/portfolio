export function ContactSection() {
  return (
    <section id="contact" className="rounded-[2rem] border border-slate-800/80 bg-slate-900/70 p-8 lg:p-12">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
        Contact
      </p>
      <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
        Let&rsquo;s build something meaningful together.
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-slate-400">
        I am open to freelance work, collaborations, and new opportunities across full stack development, AI, frontend development and backend development.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="mailto:amanjotsingh1801@gmail.com"
          className="rounded-full bg-white px-5 py-3 font-medium text-slate-950 transition hover:bg-slate-200"
        >
          amanjotsingh1801@gmail.com
        </a>
        <a
          href="https://github.com/amanjot-singh1801"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-slate-700 px-5 py-3 font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/amanjotsingh18"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-slate-700 px-5 py-3 font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
        >
          LinkedIn
        </a>
        <a
          href="/Amanjot_Singh_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
        >
          View Resume
        </a>
        <a
          href="https://leetcode.com/u/amanjot1801/"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-slate-700 px-5 py-3 font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
        >
          LeetCode
        </a>
        {/* <a
          href="https://www.geeksforgeeks.org/user/amanjotsingh1801/"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-slate-700 px-5 py-3 font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
        >
          GeeksforGeeks
        </a> */}
      </div>
    </section>
  );
}
