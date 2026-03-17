import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="grid min-h-[calc(100vh-12rem)] items-center gap-10 py-10 md:grid-cols-[1.3fr_1fr] md:py-16">
      <div className="space-y-6 reveal-up">
        <p className="chip">Frontend Developer</p>
        <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
          Adegoke Peter
        </h1>
        <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
          I build modern, responsive web applications with clean design and
          great user experience.
        </p>
        <div className="flex items-center gap-4">
          <Link href="/contact" className="btn-primary">
            Contact Me
          </Link>
        </div>
      </div>
      <div className="reveal-up-delay relative mx-auto w-full max-w-sm">
        <Image
          src="/profile-placeholder.svg"
          alt="Adegoke Peter profile placeholder"
          width={500}
          height={500}
          className="w-full rounded-3xl border border-blue-300/20 bg-slate-900/60 p-3 shadow-2xl shadow-blue-950/40"
        />
      </div>
    </section>
  );
}
