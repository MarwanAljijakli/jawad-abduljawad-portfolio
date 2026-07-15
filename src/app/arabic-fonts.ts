import { Noto_Kufi_Arabic } from "next/font/google";

export const arabicFont = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-ar",
  display: "optional",
  preload: false,
});
