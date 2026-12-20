import { ImageResponse } from "next/og";
import { scents } from "./(site)/data/scents";

export const alt = "Verre Noir — fragrance as a closed room. A design concept.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(160deg, #2a1020 0%, #140a16 55%, #0b060c 100%)",
          color: "#f2eae5",
          fontFamily: "Georgia, 'Times New Roman', serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 20,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#b3a1a9",
          }}
        >
          <span>Six compositions</span>
          <span>One flacon, cut in glass</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 150, lineHeight: 0.95 }}>Verre</span>
          <span style={{ fontSize: 150, lineHeight: 0.95, fontStyle: "italic", color: "#d9a25f", marginLeft: 180 }}>
            Noir
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ height: 1, background: "rgba(242,234,229,0.25)" }} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "monospace",
              fontSize: 19,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#b3a1a9",
            }}
          >
            <span>Fragrance as a closed room</span>
            <span>{scents.map((scent) => scent.family).join(" · ")}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
