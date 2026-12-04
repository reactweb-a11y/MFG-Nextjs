import React from "react";

export default function HomeFooter() {
  return (
    <>
      <footer
        style={{
          background: "#070C16",
          color: "rgba(255,255,255,.55)",
          font: "500 12px 'IBM Plex Mono'",
          letterSpacing: ".04em",
        }}
      >
        <div
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            padding: "16px clamp(18px,4vw,36px)",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <span>EST. 2010 · 350+ CLIENTS · SAN RAMON · TEMPE · MUMBAI</span>
          <span>+1 (925) 205 8356</span>
        </div>
      </footer>
    </>
  );
}
