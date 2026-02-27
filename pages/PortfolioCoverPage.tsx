import React from "react";

export function PortfolioCoverPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.26),_transparent_52%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.2),_transparent_48%)]" />

        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-14 sm:px-10 lg:px-16">
          <div className="grid items-start gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-14">
            <div className="space-y-8">
              <div className="inline-flex items-center rounded-full border border-sky-300/30 bg-sky-400/10 px-4 py-1 text-sm font-medium tracking-wide text-sky-200">
                UX Design Portfolio
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  AMAR CHAVAN
                </h1>
                <p className="max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                  Product-focused UX Design Leader with 14+ years of experience
                  building scalable enterprise platforms across Banking,
                  Fintech, Telecom, and SaaS domains. Proven track record of
                  reducing operational inefficiencies, improving task success
                  rates, and driving scalable design systems adoption across
                  complex enterprise ecosystems. Experienced in leading
                  cross-functional product teams and aligning UX strategy with
                  measurable business outcomes.
                </p>
              </div>
            </div>

            <aside className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200">
                Contact
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-slate-200 sm:text-base">
                <li>
                  <span className="block text-slate-400">Location</span>
                  <span className="font-medium">Pune, India</span>
                </li>
                <li>
                  <span className="block text-slate-400">Phone</span>
                  <a
                    href="tel:+919657848876"
                    className="font-medium transition-colors hover:text-sky-300"
                  >
                    📞 +91 9657848876
                  </a>
                </li>
                <li>
                  <span className="block text-slate-400">Email</span>
                  <a
                    href="mailto:amar.krd96@gmail.com"
                    className="font-medium transition-colors hover:text-sky-300"
                  >
                    📧 amar.krd96@gmail.com
                  </a>
                </li>
                <li>
                  <span className="block text-slate-400">LinkedIn</span>
                  <a
                    href="https://linkedin.com/in/amar-chavan-a1751040"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-sky-200 transition-colors hover:text-sky-300"
                  >
                    🔗 linkedin.com/in/amar-chavan-a1751040
                  </a>
                </li>
                <li>
                  <span className="block text-slate-400">Portfolio</span>
                  <span className="font-medium text-slate-500">🔗 Coming soon</span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
