"use client";

import { useState } from "react";
import { FileText, Download, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

interface PdfPreviewProps {
  pdfUrl: string;
  title: string;
}

export function PdfPreview({ pdfUrl, title }: PdfPreviewProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!pdfUrl) return null;

  return (
    <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-7 backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              Official Document Preview
            </h3>
            <p className="text-xs text-white/50">
              Interactive PDF document inspection with direct fallback download.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.04] text-xs font-medium text-white/80 hover:bg-white/[0.08] hover:text-white transition-colors"
          >
            <span>Open PDF</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-xs font-medium text-indigo-300 hover:bg-indigo-500/20 transition-colors"
          >
            <span>{isOpen ? "Hide Preview" : "Show Preview"}</span>
            {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mt-6 rounded-xl overflow-hidden border border-white/10 bg-black/40">
          <object
            data={pdfUrl}
            type="application/pdf"
            className="w-full h-[600px] rounded-xl"
            aria-label={`PDF document for ${title}`}
          >
            <div className="flex flex-col items-center justify-center p-12 text-center text-white/70">
              <FileText className="w-12 h-12 text-white/30 mb-4" />
              <p className="text-sm font-medium mb-2">
                Your browser does not support embedded PDF previews.
              </p>
              <a
                href={pdfUrl}
                download
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF directly</span>
              </a>
            </div>
          </object>
        </div>
      )}
    </div>
  );
}
