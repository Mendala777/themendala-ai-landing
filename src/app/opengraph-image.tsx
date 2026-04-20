import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "theMendala - Szkolenia AI dla urzędów";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          background:
            "radial-gradient(circle at top left, rgba(217,164,83,0.35), transparent 30%), radial-gradient(circle at right, rgba(102,153,255,0.18), transparent 30%), #0f172a",
          color: "#ffffff",
          padding: "64px",
          flexDirection: "column",
          justifyContent: "space-between"
        }}
      >
        <div
          style={{
            display: "inline-flex",
            border: "1px solid rgba(255,255,255,0.16)",
            borderRadius: "999px",
            padding: "12px 18px",
            fontSize: 24
          }}
        >
          theMendala
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: 70,
              lineHeight: 1.02,
              fontWeight: 700,
              maxWidth: "900px",
              letterSpacing: "-0.04em"
            }}
          >
            Szkolenia AI dla urzędów
          </div>

          <div
            style={{
              fontSize: 30,
              color: "rgba(255,255,255,0.82)",
              maxWidth: "840px",
              lineHeight: 1.35
            }}
          >
            Praktyczne warsztaty dla administracji publicznej - bezpieczeństwo,
            komunikacja, pisma, analizy i realne zastosowania AI.
          </div>
        </div>

        <div style={{ fontSize: 26, color: "rgba(255,255,255,0.72)" }}>
          Michał Mendala
        </div>
      </div>
    ),
    {
      ...size
    }
  );
}