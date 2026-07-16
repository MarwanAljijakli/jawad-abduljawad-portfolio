import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const baseUrl = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const expectedCanonical = (process.env.EXPECTED_SITE_URL || "https://jawad-hamdi-abduljawad.vercel.app").replace(/\/$/, "");

const failures = [];
const passes = [];

function check(name, condition, detail = "") {
  try {
    assert.ok(condition, detail || name);
    passes.push(name);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
  }
}

async function get(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);
  check(`${path} returns 200`, response.status === 200, `received ${response.status}`);
  return response;
}

function count(source, pattern) {
  return [...source.matchAll(pattern)].length;
}

function metaContent(html, attribute, value) {
  const tag = html.match(new RegExp(`<meta[^>]+${attribute}=["']${value}["'][^>]*>`, "i"))?.[0] ||
    html.match(new RegExp(`<meta[^>]+content=["'][^"']+["'][^>]+${attribute}=["']${value}["'][^>]*>`, "i"))?.[0];
  return tag?.match(/content=["']([^"']+)["']/i)?.[1] || "";
}

function linkHref(html, rel, hreflang) {
  const links = html.match(/<link\b[^>]*>/gi) || [];
  const link = links.find((tag) =>
    new RegExp(`rel=["']${rel}["']`, "i").test(tag) &&
    (!hreflang || new RegExp(`hreflang=["']${hreflang}["']`, "i").test(tag)),
  );
  return link?.match(/href=["']([^"']+)["']/i)?.[1] || "";
}

const [latinFontSource, arabicFontSource, englishLayoutSource, arabicLayoutSource, globalCssSource, englishOgSource] = await Promise.all([
  readFile(new URL("../src/app/fonts.ts", import.meta.url), "utf8"),
  readFile(new URL("../src/app/arabic-fonts.ts", import.meta.url), "utf8"),
  readFile(new URL("../src/app/(english)/layout.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/(arabic)/layout.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/globals.css", import.meta.url), "utf8"),
  readFile(new URL("../src/app/(english)/opengraph-image.tsx", import.meta.url), "utf8"),
]);

check(
  "Latin font matches Marwan",
  latinFontSource.includes("Instrument_Sans") &&
    latinFontSource.includes('variable: "--font-latin"') &&
    latinFontSource.includes('display: "swap"') &&
    !/Manrope|Syne/.test(latinFontSource),
);
check(
  "Arabic font matches Marwan",
  arabicFontSource.includes("IBM_Plex_Sans_Arabic") &&
    arabicFontSource.includes('weight: ["400", "600"]') &&
    arabicFontSource.includes('variable: "--font-arabic"') &&
    arabicFontSource.includes('display: "swap"') &&
    arabicFontSource.includes("preload: false") &&
    !arabicFontSource.includes("Noto_Kufi_Arabic"),
);
check(
  "English layout exposes the Latin font on html",
  englishLayoutSource.includes('className={latinFont.variable}') && !englishLayoutSource.includes("bodyFont") && !englishLayoutSource.includes("displayFont"),
);
check(
  "Arabic layout exposes both font families on html",
  arabicLayoutSource.includes('[latinFont.variable, arabicFont.variable].join(" ")'),
);
check(
  "Styles use only the Marwan font variables",
  globalCssSource.includes("var(--font-latin)") &&
    globalCssSource.includes("var(--font-arabic)") &&
    !/--font-body|--font-display|--font-ar:|Courier New/.test(globalCssSource),
);
check(
  "Mobile styles preserve the web fonts",
  !/--font-(?:latin|arabic)\s*:/.test(globalCssSource),
);
check(
  "English Open Graph art follows Marwan font fallback",
  englishOgSource.includes('fontFamily: "sans-serif"') && !englishOgSource.includes("Arial"),
);

const [englishResponse, arabicResponse] = await Promise.all([get("/"), get("/ar")]);
const [english, arabic] = await Promise.all([englishResponse.text(), arabicResponse.text()]);

const fontPreloadPattern = /<link[^>]+rel="preload"[^>]+href="[^"]+\.woff2(?:\?[^"]*)?"[^>]*>/g;
check("English preloads only Instrument Sans", count(english, fontPreloadPattern) === 1);
check("Arabic route avoids eager IBM font preloads", count(arabic, fontPreloadPattern) === 1);

check("English language and direction", /<html[^>]+lang="en"[^>]+dir="ltr"/.test(english));
check("Arabic language and direction", /<html[^>]+lang="ar"[^>]+dir="rtl"/.test(arabic));
check("English has one H1", count(english, /<h1\b/g) === 1);
check("Arabic has one H1", count(arabic, /<h1\b/g) === 1);
check("Jawad identity is present", english.includes("Jawad Hamdi Abduljawad") && arabic.includes("جواد حمدي عبد الجواد"));
check("University is present", english.includes("King Abdulaziz University") && arabic.includes("جامعة الملك عبدالعزيز"));
check("Three awards are present", ["GameOn Game Jam", "SAQIR Drone Challenge", "TechHub Capture The Flag"].every((value) => english.includes(value)));
check("Two leadership roles are present", count(english, /Vice President, Tech Department/g) >= 2);
check("eJPT is explicitly in progress", english.includes("In progress") && english.includes("eLearnSecurity Junior Penetration Tester") && arabic.includes("قيد الدراسة"));
check("KAUST claim is limited to advanced stage", english.includes("Advanced stage") && !/completed[^<]{0,80}KAUST|KAUST[^<]{0,80}completed/i.test(english));
check("Public project links are present", english.includes("https://github.com/JawadAbduljawad/CryptoCo-py") && english.includes("https://pypi.org/project/cryptoco-py/"));
check(
  "English hero leads with cybersecurity and hardware",
  english.includes("I test systems for weakness—and build hardware for control.") &&
    english.includes("Cybersecurity · Linux · Embedded hardware"),
);
check(
  "Arabic hero leads with cybersecurity and hardware",
  arabic.includes("أختبر الأنظمة بحثًا عن نقاط الضعف، وأبني العتاد للتحكم.") &&
    arabic.includes("الأمن السيبراني · Linux · العتاد المضمن"),
);
check(
  "Header identity is security-first in both locales",
  english.includes("SECURITY · LINUX · HARDWARE") &&
    arabic.includes("أمن سيبراني · LINUX · عتاد"),
);
check(
  "Security practice exposes the CV-backed toolkit",
  ["Nmap", "Wireshark", "Burp Suite", "Netcat", "Metasploit basics", "Kali", "Debian"].every((value) => english.includes(value)),
);
check(
  "Hardware practice exposes the CV-backed toolkit",
  ["Arduino", "ESP32", "Flight control", "Racing Drone System"].every((value) => english.includes(value)),
);
check(
  "Cybersecurity work is shown before supporting projects",
  english.indexOf("Security Assessment Lab") < english.indexOf("Racing Drone System") &&
    english.indexOf("Racing Drone System") < english.indexOf("CryptoCo-py") &&
    english.indexOf("CryptoCo-py") < english.indexOf("KAU Gym App"),
);
check(
  "Security result leads recognition",
  english.lastIndexOf("TechHub Capture The Flag") < english.lastIndexOf("SAQIR Drone Challenge") &&
    english.lastIndexOf("SAQIR Drone Challenge") < english.lastIndexOf("GameOn Game Jam"),
);
check(
  "eJPT training leads the learning timeline",
  english.indexOf("eLearnSecurity Junior Penetration Tester") < english.indexOf("BSc in Computer Science"),
);
check(
  "Metadata is cybersecurity and hardware first",
  english.includes("Cybersecurity &amp; Embedded Systems") &&
    arabic.includes("الأمن السيبراني والأنظمة المضمنة") &&
    metaContent(english, "name", "description").startsWith("Cybersecurity, Linux") &&
    metaContent(arabic, "name", "description").startsWith("ملف في الأمن السيبراني"),
);

const oldPositioning = [
  "From datasets to drones",
  "DATA · CODE · SYSTEMS",
  "Data, software and systems",
  "من البيانات إلى الطائرات",
  "بيانات · برمجيات · أنظمة",
  "بيانات وبرمجيات وأنظمة",
];
check(
  "Legacy data-first positioning is gone",
  oldPositioning.every((value) => !english.includes(value) && !arabic.includes(value)),
  oldPositioning.filter((value) => english.includes(value) || arabic.includes(value)).join(", "),
);
check(
  "eJPT is never represented as completed or certified",
  !/(?:certified|completed)[^<]{0,80}eJPT|eJPT[^<]{0,80}(?:certified|completed)/i.test(english) &&
    !/(?:معتمد|شهادة مكتملة)[^<]{0,80}eJPT|eJPT[^<]{0,80}(?:معتمد|شهادة مكتملة)/i.test(arabic),
);

const forbidden = [
  "Marwan",
  "Aljijakli",
  "BOHIO",
  "bohiotech",
  "Saudi Council of Engineers",
  "1272601",
  "Jawad_CV",
  "DRAFT",
];
check("No private or Marwan-specific content", forbidden.every((value) => !english.includes(value) && !arabic.includes(value)), forbidden.filter((value) => english.includes(value) || arabic.includes(value)).join(", "));
check("No Saudi phone number is published", !/(?:\+?966|00966)[\s-]?(?:5\d|\d{2})[\s-]?\d{3}[\s-]?\d{4}/.test(english + arabic));
check("No PDF is published or linked", !/\.pdf\b/i.test(english + arabic));
check("No emoji in visible source", !/\p{Extended_Pictographic}/u.test((english + arabic).replaceAll("©", "")));

for (const [name, html] of [["English", english], ["Arabic", arabic]]) {
  check(`${name} has four background videos`, count(html, /<video\b/g) === 4);
  check(`${name} videos are muted`, count(html, /<video[^>]*muted/g) === 4);
  check(`${name} videos loop`, count(html, /<video[^>]*loop/g) === 4);
  check(`${name} videos use inline playback`, count(html, /<video[^>]*playsinline/gi) === 4);
  check(`${name} has no media controls`, !/<video[^>]*\bcontrols\b/i.test(html));
  check(`${name} defers all video URLs`, count(html, /<source[^>]*data-src="\/media\//g) === 4 && !/<source[^>]*\ssrc=/i.test(html));
  check(`${name} includes four poster fallbacks`, count(html, /poster="\/media\/[^"]+-poster\.webp"/g) === 4);
  check(`${name} includes theme and motion preferences`, html.includes("data-theme-toggle") && html.includes("data-motion-toggle"));
  check(`${name} language switch is present`, html.includes(name === "English" ? 'href="/ar"' : 'href="/"'));
}

check("English canonical is correct", linkHref(english, "canonical") === `${expectedCanonical}/` || linkHref(english, "canonical") === expectedCanonical);
check("Arabic canonical is correct", linkHref(arabic, "canonical") === `${expectedCanonical}/ar`);
for (const [label, html] of [["English", english], ["Arabic", arabic]]) {
  check(`${label} has en-US hreflang`, Boolean(linkHref(html, "alternate", "en-US")));
  check(`${label} has ar-SA hreflang`, Boolean(linkHref(html, "alternate", "ar-SA")));
  check(`${label} has x-default hreflang`, Boolean(linkHref(html, "alternate", "x-default")));
  const jsonText = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  let graph = [];
  try {
    graph = JSON.parse(jsonText || "{}")["@graph"] || [];
  } catch {
    // Reported by the assertion below.
  }
  check(`${label} JSON-LD is valid`, graph.length === 3);
  check(`${label} JSON-LD includes Person`, graph.some((entry) => entry["@type"] === "Person"));
  const person = graph.find((entry) => entry["@type"] === "Person");
  check(
    `${label} JSON-LD is cybersecurity-first`,
    ["Cybersecurity", "Penetration testing", "Network analysis", "Linux security", "Embedded systems", "Hardware integration"]
      .every((topic) => person?.knowsAbout?.includes(topic)),
  );
  check(`${label} JSON-LD contains no telephone`, !jsonText?.includes("telephone"));
  const ogImage = metaContent(html, "property", "og:image");
  check(`${label} exposes an OG image`, Boolean(ogImage));
  if (ogImage) {
    const imageUrl = new URL(new URL(ogImage, baseUrl).pathname, baseUrl);
    const imageResponse = await fetch(imageUrl);
    check(`${label} OG image resolves`, imageResponse.status === 200, `${imageUrl} returned ${imageResponse.status}`);
    check(`${label} OG image is PNG`, imageResponse.headers.get("content-type")?.includes("image/png"));
  }
}

check("X-Powered-By is absent", !englishResponse.headers.has("x-powered-by"));
for (const header of ["x-content-type-options", "x-frame-options", "referrer-policy", "permissions-policy", "strict-transport-security"]) {
  check(`${header} security header is present`, Boolean(englishResponse.headers.get(header)));
}

const utilityPaths = ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest", "/icon.svg", "/jawad-runtime.js"];
for (const path of utilityPaths) await get(path);

const manifestResponse = await fetch(`${baseUrl}/manifest.webmanifest`);
const manifest = await manifestResponse.json();
check(
  "Manifest is cybersecurity and hardware first",
  /cybersecurity/i.test(manifest.description || "") &&
    /embedded hardware/i.test(manifest.description || ""),
);

const runtimeResponse = await fetch(`${baseUrl}/jawad-runtime.js`);
const runtime = await runtimeResponse.text();
check("Runtime is compact", Buffer.byteLength(runtime) < 16_000, `${Buffer.byteLength(runtime)} bytes`);
check("Runtime is revalidated instead of immutable", /must-revalidate/.test(runtimeResponse.headers.get("cache-control") || "") && !/immutable/.test(runtimeResponse.headers.get("cache-control") || ""));
check("Runtime implements reduced motion and Save-Data", runtime.includes("prefers-reduced-motion") && runtime.includes("saveData"));
check("Runtime chooses only the most visible video", runtime.includes("playMostVisibleVideo"));

const mediaFiles = [
  "/media/systems-field.mp4",
  "/media/recognition.mp4",
  "/media/learning.mp4",
  "/media/contact.mp4",
];
let totalMediaBytes = 0;
for (const path of mediaFiles) {
  const response = await get(path);
  const bytes = (await response.arrayBuffer()).byteLength;
  totalMediaBytes += bytes;
  check(`${path} is H.264 MP4`, response.headers.get("content-type")?.includes("video/mp4"));
  check(`${path} is individually lightweight`, bytes < 1_200_000, `${bytes} bytes`);
  check(`${path} has bounded cache`, /stale-while-revalidate/.test(response.headers.get("cache-control") || ""));
}
check("All background videos stay below 2 MB", totalMediaBytes < 2_000_000, `${totalMediaBytes} bytes`);

if (failures.length) {
  console.error(`\n${failures.length} verification check(s) failed:`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`Verified ${passes.length} contracts against ${baseUrl}.`);
}
