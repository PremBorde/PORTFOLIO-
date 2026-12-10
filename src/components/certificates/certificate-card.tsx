"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Certificate } from "@/data/certificates";

interface CertificateCardProps {
  certificate: Certificate;
}

export function CertificateCard({ certificate }: CertificateCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(certificate.certificateId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full">
      {/* Outer Frame: Deep navy with rich shadow and refined double border (Udacity reference style) */}
      <div className="relative rounded-2xl bg-[#070e24] p-3 sm:p-5 md:p-6 shadow-2xl shadow-black/70 border border-[#1b2a54] ring-1 ring-white/10">
        
        {/* Subtle decorative gold-accented corner lines */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-400/40 pointer-events-none rounded-tl-sm" />
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-400/40 pointer-events-none rounded-tr-sm" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-400/40 pointer-events-none rounded-bl-sm" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-400/40 pointer-events-none rounded-br-sm" />

        {/* Inner Card: Off-white parchment style with crisp typography */}
        <div className="relative overflow-hidden rounded-xl bg-[#faf8f5] text-slate-900 p-6 sm:p-10 md:p-12 lg:p-14 border border-[#e8e4dc] shadow-inner">
          
          {/* Subtle Guilloche / Medallion Watermark in background */}
          <div
            className="absolute inset-0 flex items-center justify-center opacity-[0.035] pointer-events-none select-none"
            aria-hidden="true"
          >
            <svg
              className="w-96 h-96 text-slate-900"
              viewBox="0 0 200 200"
              fill="currentColor"
            >
              <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx="100" cy="100" r="75" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M100 25 L108 45 L130 45 L112 58 L119 78 L100 66 L81 78 L88 58 L70 45 L92 45 Z"
                fill="currentColor"
              />
              <circle cx="100" cy="100" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
              <path
                d="M100 70 L105 85 L120 85 L108 95 L112 110 L100 100 L88 110 L92 95 L80 85 L95 85 Z"
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Certificate Content Flow */}
          <div className="relative z-10 flex flex-col items-center text-center">
            
            {/* 1. Issuer Wordmark */}
            <div className="flex flex-col items-center gap-1.5 mb-5 sm:mb-7">
              <div className="flex items-center gap-2">
                <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  {certificate.issuer}
                </span>
                {certificate.collaboration && (
                  <span className="text-xs sm:text-sm font-medium text-slate-600">
                    × {certificate.collaboration}
                  </span>
                )}
              </div>
              {certificate.collaboration && (
                <span className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                  In Collaboration With {certificate.collaboration}
                </span>
              )}
            </div>

            {/* Decorative divider */}
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-amber-600/50 to-transparent mb-5 sm:mb-6" />

            {/* 2. Small Label */}
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-slate-500 mb-3 sm:mb-4">
              Certificate of Completion
            </p>

            {/* 3. Course Title */}
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight max-w-2xl mb-6 sm:mb-8">
              {certificate.title}
            </h1>

            {/* 4. Awarded to */}
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 mb-2">
              Awarded to
            </p>

            {/* 5. Recipient Name */}
            <p className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-indigo-900 tracking-tight mb-5 sm:mb-6">
              {certificate.recipient}
            </p>

            {/* 6. Completed on & Duration */}
            <p className="text-xs sm:text-sm text-slate-600 font-medium mb-8 sm:mb-10">
              Completed on <span className="font-semibold text-slate-800">{certificate.completedOn}</span>
              <span className="mx-2 text-slate-400">•</span>
              Duration <span className="font-semibold text-slate-800">{certificate.duration}</span>
            </p>

            {/* 7. Signatory Line */}
            <div className="w-full max-w-md pt-5 border-t border-slate-200/90 mb-8 sm:mb-10">
              <p className="font-serif italic text-lg sm:text-xl text-slate-800 mb-1">
                {certificate.signatory.split(",")[0]}
              </p>
              <p className="text-xs text-slate-500 font-medium">
                {certificate.signatory.includes(",")
                  ? certificate.signatory.substring(certificate.signatory.indexOf(",") + 1).trim()
                  : "Authorized Signatory"}
              </p>
            </div>

            {/* 8. Certificate ID bar with Copy Button */}
            <div className="w-full max-w-lg rounded-xl bg-white/80 p-3 sm:p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
              <div className="min-w-0 flex-1">
                <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-0.5">
                  Certificate ID
                </span>
                <span className="font-mono text-xs sm:text-sm font-semibold text-slate-800 break-all select-all">
                  {certificate.certificateId}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy Certificate ID"
                className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
