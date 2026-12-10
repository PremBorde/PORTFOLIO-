"use client";

import { useState } from "react";
import { ExternalLink, Download, Copy, Check, Calendar, Clock, Key, Building2 } from "lucide-react";
import type { Certificate } from "@/data/certificates";

interface CtaPanelProps {
  certificate: Certificate;
}

export function CtaPanel({ certificate }: CtaPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(certificate.certificateId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isRealVerifyUrl =
    certificate.verifyUrl &&
    !certificate.verifyUrl.startsWith("<") &&
    certificate.verifyUrl.startsWith("http");

  return (
    <aside
      aria-label="Certificate Actions and Details"
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 backdrop-blur-md shadow-xl flex flex-col justify-between"
    >
      <div>
        {/* Heading & Sub-line */}
        <div className="mb-6">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-violet-400/90 mb-1.5 block">
            Credential Overview
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-2 font-display">
            {certificate.title}
          </h2>
          <p className="text-sm font-medium text-white/70">
            Issued by <span className="text-white font-semibold">{certificate.issuer}</span>
            {certificate.collaboration && (
              <span className="text-white/60"> (in collaboration with {certificate.collaboration})</span>
            )}
          </p>
        </div>

        {/* Action Buttons: Full width on mobile, stack gracefully */}
        <div className="flex flex-col gap-3 mb-8">
          {/* Primary Button: Verify on LinkedIn / Issuer */}
          {isRealVerifyUrl ? (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:brightness-110 hover:shadow-indigo-600/40 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-[#050505]"
            >
              <span>Verify on {certificate.issuer.includes("LinkedIn") ? "LinkedIn" : certificate.issuer}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <div className="space-y-1">
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (!isRealVerifyUrl) {
                    e.preventDefault();
                    alert("The issuer verification URL will be updated soon. In the meantime, you can download the verified PDF certificate below.");
                  }
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:brightness-110 hover:shadow-indigo-600/40 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-[#050505]"
              >
                <span>Verify on {certificate.issuer.includes("LinkedIn") ? "LinkedIn" : certificate.issuer}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              {!isRealVerifyUrl && (
                <p className="text-[11px] text-amber-400/80 text-center font-mono">
                  [TODO: Issuer verification URL pending update]
                </p>
              )}
            </div>
          )}

          {/* Secondary Button: Download certificate (PDF) */}
          {certificate.pdf && (
            <a
              href={certificate.pdf}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/[0.08] hover:border-white/25 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-[#050505]"
            >
              <Download className="w-4 h-4 text-white/80" />
              <span>Download certificate (PDF)</span>
            </a>
          )}
        </div>

        {/* Small Facts List */}
        <div className="border-t border-white/10 pt-6 mb-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4 font-mono">
            Credential Details
          </h3>
          <dl className="space-y-3.5 text-xs sm:text-sm">
            <div className="flex items-start justify-between gap-3">
              <dt className="text-white/50 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-white/30 shrink-0" />
                <span>Issuer</span>
              </dt>
              <dd className="font-medium text-white text-right">
                {certificate.issuer}
                {certificate.collaboration && (
                  <span className="block text-[11px] text-white/50">
                    collab: {certificate.collaboration}
                  </span>
                )}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-3">
              <dt className="text-white/50 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-white/30 shrink-0" />
                <span>Completed</span>
              </dt>
              <dd className="font-medium text-white text-right">
                {certificate.completedOn}
                {certificate.completedOn === "26 October" && (
                  <span className="block text-[10px] text-amber-400/70 font-mono">
                    (Year to be confirmed)
                  </span>
                )}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-3">
              <dt className="text-white/50 flex items-center gap-2">
                <Clock className="w-4 h-4 text-white/30 shrink-0" />
                <span>Duration</span>
              </dt>
              <dd className="font-medium text-white text-right">
                {certificate.duration}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-3">
              <dt className="text-white/50 flex items-center gap-2">
                <Key className="w-4 h-4 text-white/30 shrink-0" />
                <span>Certificate ID</span>
              </dt>
              <dd className="font-mono text-xs text-white/90 text-right flex items-center gap-1.5">
                <span className="truncate max-w-[140px] sm:max-w-[180px]">
                  {certificate.certificateId}
                </span>
                <button
                  type="button"
                  onClick={handleCopyId}
                  title="Copy Certificate ID"
                  aria-label="Copy Certificate ID"
                  className="p-1 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </dd>
            </div>
          </dl>
        </div>

        {/* Skills Tag Pills if available */}
        {certificate.skills && certificate.skills.length > 0 && (
          <div className="border-t border-white/10 pt-5 mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-3 font-mono">
              Competencies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {certificate.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-white/70"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Small Muted Note (Required disclaimer) */}
      <div className="rounded-xl border border-white/5 bg-white/[0.015] p-3.5 text-[11px] leading-relaxed text-white/40">
        <p>
          This page is a display copy on my portfolio. Use the button above to check the credential with the issuer.
        </p>
      </div>
    </aside>
  );
}
