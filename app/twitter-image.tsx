import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Tejpal Aradhya CP — Full Stack Developer & Builder";
export const size = {
  height: 630,
  width: 1200,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        backgroundColor: "#f1f2ec",
        color: "#0b0e0c",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px",
        width: "100%",
      }}
    >
      <div
        style={{
          alignItems: "center",
          color: "#1a7f37",
          display: "flex",
          fontSize: 28,
          gap: "12px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        <div
          style={{
            backgroundColor: "#1a7f37",
            borderRadius: "50%",
            display: "flex",
            height: 14,
            width: 14,
          }}
        />
        Tejpal Aradhya CP — Portfolio
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 118,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          TEJPAL
        </div>
        <div
          style={{
            color: "#1a7f37",
            display: "flex",
            fontSize: 80,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          ARADHYA CP
        </div>
      </div>

      <div
        style={{
          alignItems: "flex-end",
          color: "#0b0e0c",
          display: "flex",
          fontSize: 30,
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex" }}>Full Stack Developer & Builder</div>
        <div style={{ display: "flex", opacity: 0.6 }}>aradhyacp.in</div>
      </div>
    </div>,
    { ...size }
  );
}
