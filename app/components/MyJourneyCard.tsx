"use client";

import { useRouter } from "next/navigation";

export default function MyJourneyCard() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/overview")}
      style={{
        position: "relative",
        width: "170px",
        height: "120px",
        background: "transparent",
        border: "none",
        padding: 0,
        cursor: "pointer",
      }}
    >
      {/* Back Card (slightly rotated) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "7px",
          width: "164px",
          height: "111px",
          backgroundColor: "#F9F9F9",
          border: "1px solid #E5E5EA",
          borderRadius: "20px",
          boxShadow: "0px 2px 15px 0px rgba(0, 0, 0, 0.1)",
          transform: "rotate(-1deg)",
        }}
      />

      {/* Front Card */}
      <div
        style={{
          position: "absolute",
          left: "4px",
          top: 0,
          width: "164px",
          height: "111px",
          borderRadius: "20px",
          border: "1px solid #E5E5EA",
          boxShadow: "0px 2px 15px 0px rgba(0, 0, 0, 0.1)",
          transform: "rotate(2deg)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "16px 24px 16px 16px",
        }}
      >
        {/* White Background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "white",
            borderRadius: "20px",
          }}
        />

        {/* Cloud Image Background */}
        <img
          src="/journey-card-bg.png"
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.4,
            borderRadius: "20px",
            pointerEvents: "none",
          }}
        />

        {/* Title */}
        <span
          style={{
            position: "relative",
            fontSize: "16px",
            fontWeight: 590,
            lineHeight: "20px",
            color: "#3A3A3C",
            whiteSpace: "nowrap",
          }}
        >
          See Full Journey
        </span>
      </div>
    </button>
  );
}
