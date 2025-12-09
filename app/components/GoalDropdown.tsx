"use client";

import { useState } from "react";

// Goals data array
const goals = [
  "Settle In Smoothly",
  "Stay Mentally and Emotionally Well",
  "Thrive in Grad School",
  "Build a New Community",
  "Explore U.S. Life & Culture",
  "Prepare for the Job Hunt",
  "Reflect & Grow",
];

type GoalDropdownProps = {
  initialState?: "collapsed" | "open";
};

export default function GoalDropdown({ initialState = "collapsed" }: GoalDropdownProps) {
  const [isOpen, setIsOpen] = useState(initialState === "open");

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Collapsed state
  if (!isOpen) {
    return (
      <button
        onClick={toggleDropdown}
        style={{
          width: "100%",
          padding: "12px 16px",
          borderRadius: "20px",
          border: "none",
          background:
            "radial-gradient(ellipse 60% 50% at 50% 66%, rgba(247, 247, 247, 0.7) 0%, rgba(247, 247, 247, 1) 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        <span
          style={{
            fontSize: "17px",
            fontWeight: 590,
            lineHeight: "20px",
            color: "#2C2C2E",
          }}
        >
          2025 Goals
        </span>
        <img 
          src="/chevron-down.svg" 
          alt="expand"
          style={{ 
            width: "12px", 
            height: "7px"
          }}
        />
      </button>
    );
  }

  // Open state
  return (
    <div
      style={{
        width: "100%",
        padding: "12px 16px",
        borderRadius: "20px",
        background:
          "radial-gradient(ellipse 60% 65% at 50% 66%, rgba(247, 247, 247, 0.7) 0%, rgba(247, 247, 247, 1) 100%)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      {/* Header */}
      <button
        onClick={toggleDropdown}
        style={{
          width: "100%",
          padding: 0,
          border: "none",
          background: "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        <span
          style={{
            fontSize: "17px",
            fontWeight: 590,
            lineHeight: "20px",
            color: "#2C2C2E",
          }}
        >
          2025 Goals
        </span>
        <img 
          src="/chevron-up.svg" 
          alt="collapse"
          style={{ 
            width: "12px", 
            height: "7px"
          }}
        />
      </button>

      {/* Goals List */}
      <div
        style={{
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: "28px",
          color: "#2C2C2E",
        }}
      >
        {goals.map((goal, index) => (
          <p key={index} style={{ margin: 0 }}>
            {index + 1}. {goal}
          </p>
        ))}
      </div>

      {/* "Feel Something Missing?" Card */}
      <div
        style={{
          position: "relative",
          padding: "12px 20px",
          borderRadius: "16px",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          textAlign: "center",
        }}
      >
        <svg
          style={{
            position: "absolute",
            inset: "-0.5px",
            width: "calc(100% + 1px)",
            height: "calc(100% + 1px)",
            pointerEvents: "none",
            overflow: "visible",
          }}
          preserveAspectRatio="none"
        >
          <rect
            x="0.5"
            y="0.5"
            width="calc(100% - 1px)"
            height="calc(100% - 1px)"
            rx="16"
            ry="16"
            fill="none"
            stroke="#48484A"
            strokeWidth="1"
            strokeDasharray="5 5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <p
          style={{
            position: "relative",
            fontSize: "15px",
            fontWeight: 590,
            lineHeight: "20px",
            color: "#2C2C2E",
            margin: 0,
          }}
        >
          Feel Something Missing?
        </p>
      </div>
    </div>
  );
}

