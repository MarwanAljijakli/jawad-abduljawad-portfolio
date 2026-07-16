import { ImageResponse } from "next/og";

export const alt = "Jawad Hamdi Abduljawad — cybersecurity and embedded systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#f3f1ea", color: "#101318", padding: "64px", fontFamily: "Arial, sans-serif", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(#10131816 1px, transparent 1px), linear-gradient(90deg, #10131816 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      <div style={{ position: "absolute", width: 520, height: 520, border: "2px solid #2f5bff", borderRadius: 520, right: -90, top: 55 }} />
      <div style={{ position: "absolute", width: 320, height: 320, border: "1px solid #ff5a1f", borderRadius: 320, right: 10, top: 155 }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, fontWeight: 700, letterSpacing: 2 }}>
          <span>JAWAD H. ABDULJAWAD</span><span>JEDDAH / SA</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 840 }}>
          <span style={{ color: "#2f5bff", fontSize: 22, fontWeight: 800, letterSpacing: 3, marginBottom: 20 }}>CYBERSECURITY / LINUX / HARDWARE</span>
          <span style={{ fontSize: 82, fontWeight: 800, lineHeight: 0.98, letterSpacing: -4 }}>Security in software. Control in hardware.</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 20 }}>
          <span style={{ width: 60, height: 4, background: "#ff5a1f" }} />
          <span>Computer Science · eJPT studies in progress</span>
        </div>
      </div>
    </div>,
    size,
  );
}
