const skills = ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Next.js"];

const projects = ["Personal Portfolio Website"];

const funFacts = [
  "I love solving problems with code",
  "I'm always learning something new",
];

export default function AboutPage() {
  return (
    <section className="space-y-8 py-10 md:py-14">
      <div className="space-y-4 reveal-up">
        <p className="chip">About Me</p>
        <h1 className="text-3xl font-semibold text-white md:text-5xl">Who I Am</h1>
        <p className="max-w-3xl leading-8 text-slate-300">
          I am a passionate frontend developer who enjoys creating clean and
          user-friendly web interfaces. I started my journey in web development
          out of curiosity and have grown into building full projects using
          modern tools.
        </p>
        <p className="max-w-3xl leading-8 text-slate-300">
          I focus on writing clean, maintainable code and designing interfaces
          that are both functional and visually appealing. I enjoy learning new
          technologies and improving my skills everyday.
        </p>
        <p className="max-w-3xl leading-8 text-slate-300">
          Outside of coding, I like exploring tech trends, watching tutorials,
          and working on personal projects to sharpen my skills.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 reveal-up-delay">
        <article className="card">
          <h2 className="mb-3 text-xl font-semibold text-white">Skills</h2>
          <ul className="space-y-2 text-slate-300">
            {skills.map((skill) => (
              <li key={skill}>- {skill}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h2 className="mb-3 text-xl font-semibold text-white">Education</h2>
          <p className="text-slate-300">B.Sc. in Cyber Security (In View)</p>
        </article>

        <article className="card">
          <h2 className="mb-3 text-xl font-semibold text-white">Experience / Projects</h2>
          <ul className="space-y-2 text-slate-300">
            {projects.map((project) => (
              <li key={project}>- {project}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h2 className="mb-3 text-xl font-semibold text-white">Fun Facts</h2>
          <ul className="space-y-2 text-slate-300">
            {funFacts.map((fact) => (
              <li key={fact}>- {fact}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
