"use client";

import { useState } from "react";

// Checkmark Icon (for completed state)
const CheckmarkIcon = () => (
  <svg
    width="10"
    height="8"
    viewBox="0 0 10 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1 4L3.5 6.5L9 1"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Inner Dot (for inProgress state)
const InProgressDot = () => (
  <div
    style={{
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      backgroundColor: "#F5D675",
    }}
  />
);

export type CheckboxStatus = "default" | "inProgress" | "completed";
export type CheckboxSurface = "onDark" | "onBright";

type CheckboxProps = {
  status?: CheckboxStatus;
  surface?: CheckboxSurface;
  onStatusChange?: (newStatus: CheckboxStatus) => void;
};

export default function Checkbox({
  status: controlledStatus,
  surface = "onBright",
  onStatusChange,
}: CheckboxProps) {
  // Internal state for uncontrolled mode
  const [internalStatus, setInternalStatus] = useState<CheckboxStatus>("default");
  
  // Use controlled status if provided, otherwise use internal state
  const status = controlledStatus ?? internalStatus;

  // Cycle through statuses: default → inProgress → completed → default
  const handleClick = () => {
    const nextStatus: CheckboxStatus =
      status === "default"
        ? "inProgress"
        : status === "inProgress"
        ? "completed"
        : "default";

    // Update internal state if uncontrolled
    if (controlledStatus === undefined) {
      setInternalStatus(nextStatus);
    }

    // Notify parent if callback provided
    onStatusChange?.(nextStatus);
  };

  // Base button styles
  const baseStyles: React.CSSProperties = {
    width: "20px",
    height: "20px",
    borderRadius: "80px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
    cursor: "pointer",
    flexShrink: 0,
  };

  // Completed state (same for both surfaces)
  if (status === "completed") {
    return (
      <button
        onClick={handleClick}
        style={{
          ...baseStyles,
          backgroundColor: "#32D74B",
          border: "none",
        }}
      >
        <CheckmarkIcon />
      </button>
    );
  }

  // InProgress state
  if (status === "inProgress") {
    return (
      <button
        onClick={handleClick}
        style={{
          ...baseStyles,
          backgroundColor:
            surface === "onDark" ? "rgba(0, 0, 0, 0.4)" : "rgba(255, 255, 255, 0.6)",
          border:
            surface === "onDark" ? "2px solid #F9F9F9" : "2px solid #8E8E93",
        }}
      >
        <InProgressDot />
      </button>
    );
  }

  // Default state
  return (
    <button
      onClick={handleClick}
      style={{
        ...baseStyles,
        backgroundColor: "transparent",
        border:
          surface === "onDark"
            ? "2px solid rgba(255, 255, 255, 0.6)"
            : "2px solid #8E8E93", // Same as inProgress onBright border
        boxSizing: "border-box",
      }}
    />
  );
}

