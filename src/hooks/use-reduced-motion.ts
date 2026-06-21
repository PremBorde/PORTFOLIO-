"use client";

import { useEffect } from "react";

export function useReducedMotion() {
  useEffect(() => {
    return undefined;
  }, []);

  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function getReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
