"use client";

import { useEffect, useState } from "react";
import { BREAKPOINTS } from "@/constants/breakpoints";

type ScreenState = {
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLg: boolean;
  isMd: boolean;
  isSm: boolean;
};

const EMPTY: ScreenState = {
  width: 0,
  height: 0,
  isMobile: false,
  isTablet: false,
  isDesktop: false,
  isLg: false,
  isMd: false,
  isSm: false,
};

function readScreen(): ScreenState {
  if (typeof window === "undefined") return EMPTY;

  const width = window.innerWidth;
  const height = window.innerHeight;

  return {
    width,
    height,
    isMobile: width < BREAKPOINTS.md,
    isTablet: width >= BREAKPOINTS.md && width < BREAKPOINTS.lg,
    isDesktop: width >= BREAKPOINTS.lg,
    isSm: width >= BREAKPOINTS.sm,
    isMd: width >= BREAKPOINTS.md,
    isLg: width >= BREAKPOINTS.lg,
  };
}

export function useScreen() {
  const [screen, setScreen] = useState<ScreenState>(EMPTY);

  useEffect(() => {
    const update = () => setScreen(readScreen());
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return screen;
}
