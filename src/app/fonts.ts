import { Manrope, Syne } from "next/font/google";

export const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "optional",
  preload: false,
});

export const displayFont = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "optional",
  preload: false,
});
