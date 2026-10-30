"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

/** Білий текст на жовтій кривій плямі (у SVG) */
export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <motion.img
      src="/brand/logo.svg"
      alt="ROMDOMDOM"
      width={1196}
      height={208}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={cn("h-full w-full object-contain object-left", className)}
      whileHover={{ rotate: [-0.5, 0.8, -0.3, 0], scale: 1.04 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    />
  );
}
