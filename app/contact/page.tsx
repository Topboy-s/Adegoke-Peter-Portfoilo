export default function ContactPage() {
  return (
    <section className="space-y-8 py-10 md:py-14">
      <div className="space-y-4 reveal-up">
        <p className="chip">Contact Me</p>
        <h1 className="text-3xl font-semibold text-white md:text-5xl">Let&apos;s Connect</h1>
        <p className="max-w-2xl leading-8 text-slate-300">
          I&apos;m open to opportunities, collaboration, and exciting frontend
          projects. Feel free to reach out through any of the channels below.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 reveal-up-delay">
        <article className="card space-y-2">
          <h2 className="text-xl font-semibold text-white">Direct Contact</h2>
          <p className="text-slate-300">
            <span className="font-medium text-blue-200">Email:</span>{" "}
            <a className="underline decoration-blue-400/70 underline-offset-4" href="mailto:Adegokep661@gmail.com">
              Adegokep661@gmail.com
            </a>
          </p>
          <p className="text-slate-300">
            <span className="font-medium text-blue-200">Phone:</span>{" "}
            <a className="underline decoration-blue-400/70 underline-offset-4" href="tel:+2348038392403">
              +234 8038392403
            </a>
          </p>
          <p className="text-slate-300">
            <span className="font-medium text-blue-200">Location:</span> Lagos,
            Nigeria
          </p>
        </article>

        <article className="card space-y-2">
          <h2 className="text-xl font-semibold text-white">Social Links</h2>
          <p className="text-slate-300">
            <a
              className="underline decoration-blue-400/70 underline-offset-4"
              href="https://github.com/Topboy-s"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </p>
          <p className="text-slate-300">
            <a
              className="underline decoration-blue-400/70 underline-offset-4"
              href="https://www.linkedin.com/in/adegoke-peter"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>
          <p className="text-slate-300">
            <a
              className="underline decoration-blue-400/70 underline-offset-4"
              href="https://www.instagram.com/top_boy_032?igsh=YWY1NHZhbWo0MnB4&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </p>
        </article>
      </div>
    </section>
  );
}
