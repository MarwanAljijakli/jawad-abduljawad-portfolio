import "../globals.css";

import type { Metadata } from "next";

import { arabicFont } from "../arabic-fonts";
import { latinFont } from "../fonts";
import { siteUrl } from "@/content/site";

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };

const preferenceBootstrap = `(()=>{try{const d=document.documentElement;d.dataset.js='true';const t=localStorage.getItem('jawad-theme');const dark=matchMedia('(prefers-color-scheme: dark)').matches;d.dataset.theme=t==='dark'||(t!=='light'&&dark)?'dark':'light';const m=localStorage.getItem('jawad-motion');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData;d.dataset.motion=m==='reduced'||(m!=='full'&&reduced)?'reduced':'full'}catch{}})()`;

export default function ArabicRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={[latinFont.variable, arabicFont.variable].join(" ")} suppressHydrationWarning>
      <head>
        <link rel="preload" href="/media/systems-field-poster.webp" as="image" type="image/webp" />
        <script dangerouslySetInnerHTML={{ __html: preferenceBootstrap }} />
      </head>
      <body>
        {children}
        <script src="/jawad-runtime.js" defer />
      </body>
    </html>
  );
}
