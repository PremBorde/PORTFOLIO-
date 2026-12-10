import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCertificate, getAllCertificateSlugs } from "@/data/certificates";
import { CertificateCard } from "@/components/certificates/certificate-card";
import { CtaPanel } from "@/components/certificates/cta-panel";
import { PdfPreview } from "@/components/certificates/pdf-preview";
import { ArrowLeft } from "lucide-react";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getAllCertificateSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cert = getCertificate(slug);

  if (!cert) {
    return {
      title: "Certificate Not Found — Prem Borde",
      description: "The requested certificate credential could not be found.",
    };
  }

  const title = `${cert.title} — Prem Borde`;
  const description = `Certificate of Completion issued by ${cert.issuer} to ${cert.recipient}. Certificate ID: ${cert.certificateId}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: "/prem-profile.jpg",
          width: 800,
          height: 800,
          alt: `Prem Borde — ${cert.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CertificateDetailPage({ params }: Props) {
  const { slug } = await params;
  const cert = getCertificate(slug);

  if (!cert) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col selection:bg-indigo-500/30">
      
      {/* Top Bar: Slim dark bar with name/logo left, "← Back to portfolio" right */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060608]/90 px-4 sm:px-6 lg:px-8 py-3.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-white hover:text-indigo-400 transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs text-white font-mono font-bold shadow-md shadow-indigo-600/30">
              PB
            </span>
            <span>PREM BORDE</span>
          </Link>

          <Link
            href="/#certifications"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors py-1 px-2.5 rounded-lg hover:bg-white/[0.05]"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to portfolio</span>
          </Link>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-1 py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          
          {/* Desktop >= 1024px: Two columns (~65% / 35%). Mobile < 1024px: Single column (Card first, then CTA) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
            
            {/* Left Column: Framed Certificate Card (~65%) */}
            <div className="lg:col-span-7 xl:col-span-8 order-1">
              <CertificateCard certificate={cert} />
            </div>

            {/* Right Column: Info / CTA Panel (~35%) */}
            <div className="lg:col-span-5 xl:col-span-4 order-2 lg:sticky lg:top-24">
              <CtaPanel certificate={cert} />
            </div>
          </div>

          {/* Below (Optional): Embedded PDF Preview */}
          {cert.pdf && (
            <PdfPreview pdfUrl={cert.pdf} title={cert.title} />
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-xs text-white/40">
        <p>© {new Date().getFullYear()} Prem Borde. Hosted directly on personal portfolio.</p>
      </footer>
    </div>
  );
}
