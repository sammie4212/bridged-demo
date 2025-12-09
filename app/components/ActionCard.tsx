"use client";

import Checkbox, { type CheckboxStatus } from "./Checkbox";

type ActionCardProps = {
  variant?: "task" | "suggested" | "create" | "emptyState";
  title?: string;
  dueDate?: string;
  checkboxStatus?: CheckboxStatus; // comes from parent (JourneyPage)
  rotation?: number;
  onCheckboxToggle?: () => void;   // tells parent to update state
  onClick?: () => void;
};

export default function ActionCard({
  variant = "task",
  title = "",
  dueDate,
  checkboxStatus = "default",
  rotation = 0,
  onCheckboxToggle,
  onClick,
}: ActionCardProps) {
  // Base card styles (shared across most variants)
  const baseCardStyles: React.CSSProperties = {
    width: "168px",
    padding: "16px 12px",
    borderRadius: "20px",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
  };

  // Task card gradient (linear)
  const taskGradient =
    "linear-gradient(157deg, rgba(255, 255, 255, 0.50) -24.07%, rgba(255, 255, 255, 0.80) 149.36%)";

  // Suggested card gradient (radial)
  const suggestedGradient =
    "radial-gradient(86.85% 60.88% at 50% 66.33%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.56) 100%)";

  // Create variant - "Add a note....📝"
  if (variant === "create") {
    return (
      <div style={{ transform: `rotate(${rotation}deg)`, width: "168px" }}>
        <div
          style={{
            ...baseCardStyles,
            background:
              "linear-gradient(135deg, rgba(88, 88, 92, 0.9) 0%, rgba(72, 72, 74, 0.9) 100%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            minHeight: "98px",
          }}
        >
          <p
            style={{
              fontSize: "16px",
              fontWeight: 590,
              lineHeight: "20px",
              color: "#AEAEB2",
              margin: 0,
            }}
          >
            Add a note....📝
          </p>
        </div>
      </div>
    );
  }

  // Empty State variant - "Feel something missing?"
  if (variant === "emptyState") {
    return (
      <div style={{ transform: `rotate(${rotation}deg)`, width: "168px" }}>
        <div
          style={{
            ...baseCardStyles,
            border: "2px dashed #3A3A3C",
            background: suggestedGradient,
            opacity: 0.7,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            minHeight: "98px",
          }}
        >
          <p
            style={{
              fontSize: "16px",
              fontWeight: 590,
              lineHeight: "20px",
              color: "#2C2C2E",
              margin: 0,
            }}
          >
            Feel something missing?
          </p>
        </div>
      </div>
    );
  }

  // Suggested variant - white border, title only (no due date)
  if (variant === "suggested") {
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if ((e.key === "Enter" || e.key === " ") && onClick) {
        e.preventDefault();
        onClick();
      }
    };

    return (
      <div style={{ transform: `rotate(${rotation}deg)`, width: "168px" }}>
        <div
          role="button"
          tabIndex={onClick ? 0 : undefined}
          onClick={onClick}
          onKeyDown={handleKeyDown}
          style={{
            ...baseCardStyles,
            border: "2px solid #F9F9F9",
            background: suggestedGradient,
            display: "flex",
            flexDirection: "column",
            gap: "32px",
            cursor: onClick ? "pointer" : "default",
            padding: "16px 12px",
          }}
        >
          {/* Checkbox area – click only toggles checkbox, not the whole card */}
          <div
            style={{ display: "flex", justifyContent: "flex-end" }}
            onClick={(e) => {
              e.stopPropagation();
              onCheckboxToggle?.();
            }}
          >
            <Checkbox
              status={checkboxStatus}
              surface="onBright"
            />
          </div>

          <p
            style={{
              fontSize: "16px",
              fontWeight: 590,
              lineHeight: "20px",
              color: "#2C2C2E",
              margin: 0,
              textAlign: "left",
            }}
          >
            {title}
          </p>
        </div>
      </div>
    );
  }

  // Task variant (default) - title + optional due date + checkbox
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div style={{ transform: `rotate(${rotation}deg)`, width: "168px" }}>
      <div
        role="button"
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        style={{
          ...baseCardStyles,
          background: taskGradient,
          display: "flex",
          flexDirection: "column",
          gap: "32px",
          cursor: onClick ? "pointer" : "default",
          padding: "16px 12px",
        }}
      >
        {/* Checkbox area – click only toggles checkbox, not the whole card */}
        <div
          style={{ display: "flex", justifyContent: "flex-end" }}
          onClick={(e) => {
            e.stopPropagation();
            onCheckboxToggle?.();
          }}
        >
          <Checkbox
            status={checkboxStatus}
            surface="onBright"
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
          <p
            style={{
              fontSize: "16px",
              fontWeight: 590,
              lineHeight: "20px",
              color: "#2C2C2E",
              margin: 0,
            }}
          >
            {title}
          </p>
          {dueDate && (
            <p
              style={{
                fontSize: "16px",
                fontWeight: 590,
                lineHeight: "20px",
                color: "#8E8E93",
                margin: 0,
              }}
            >
              {dueDate}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}