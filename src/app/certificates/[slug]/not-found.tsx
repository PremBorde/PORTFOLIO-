import Link from "next/link";
import { ArrowLeft, Award } from "lucide-react";

export default function CertificateNotFound() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <header className="border-b border-white/10 bg-[#08080c]/90 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-white hover:text-indigo-400 transition-colors"
          >
            PREM BORDE
          </Link>
          <Link
            href="/#certifications"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to portfolio</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-20 text-center">
        <div className="max-w-md rounded-2xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-5">
            <Award className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold font-display text-white mb-3">
            Certificate Not Found
          </h1>
          <p className="text-sm text-white/50 leading-relaxed mb-6">
            The certificate ID or slug you requested is not listed in this portfolio or might have been renamed.
          </p>
          <Link
            href="/#certifications"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to portfolio certifications</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
