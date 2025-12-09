"use client";

import Checkbox, { type CheckboxStatus } from "./Checkbox";

// Three-dot menu icon
const MenuIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="8" cy="16" r="2" fill="#F9F9F9" />
    <circle cx="16" cy="16" r="2" fill="#F9F9F9" />
    <circle cx="24" cy="16" r="2" fill="#F9F9F9" />
  </svg>
);

// Close icon (matching the design in other components)
const CloseIcon = ({ color = "#F9F9F9" }: { color?: string }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.322695 11.697C-0.09918 12.1189 -0.119269 12.8722 0.33274 13.3041C0.764659 13.7561 1.52805 13.736 1.94993 13.3142L6.82158 8.44252L11.6932 13.3142C12.1252 13.7461 12.8685 13.7561 13.3004 13.3041C13.7524 12.8722 13.7423 12.1189 13.3104 11.6869L8.43877 6.81529L13.3104 1.95368C13.7423 1.51172 13.7524 0.768415 13.3004 0.336496C12.8685 -0.115513 12.1252 -0.105469 11.6932 0.326451L6.82158 5.1981L1.94993 0.326451C1.52805 -0.0954241 0.764659 -0.115513 0.33274 0.336496C-0.119269 0.768415 -0.09918 1.52176 0.322695 1.94364L5.19435 6.81529L0.322695 11.697Z"
      fill={color}
    />
  </svg>
);

export type ActionDetailHeaderProps = {
  title: string;
  dueDate: string;
  time: string;
  timeEstimate: string;
  checkboxStatus: CheckboxStatus;
  onCheckboxChange: () => void;
  onDueDateChange: (newDueDate: string) => void;
  onTimeChange: (newTime: string) => void;
  onClose: () => void;
};

export default function ActionDetailHeader({
  title,
  dueDate,
  time,
  timeEstimate,
  checkboxStatus,
  onCheckboxChange,
  onDueDateChange,
  onTimeChange,
  onClose,
}: ActionDetailHeaderProps) {

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "28px",
        alignItems: "flex-start",
        padding: "64px 0 0 0",
        width: "361px",
      }}
    >
      {/* Top Icons */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        {/* Menu Icon */}
        <button
          style={{
            width: "32px",
            height: "32px",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <MenuIcon />
        </button>

        {/* Close Icon */}
        <button
          onClick={onClose}
          style={{
            width: "32px",
            height: "32px",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CloseIcon color="#F9F9F9" />
        </button>
      </div>

      {/* Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          alignItems: "flex-start",
          width: "100%",
        }}
      >
        {/* Header (Title + Checkbox) */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "flex-start",
            width: "100%",
          }}
        >
          <h1
            style={{
              flex: 1,
              fontSize: "24px",
              fontWeight: 590,
              lineHeight: "30px",
              letterSpacing: "-0.06px",
              color: "#F9F9F9",
              margin: 0,
            }}
          >
            {title}
          </h1>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 0",
            }}
          >
            <Checkbox
              status={checkboxStatus}
              surface="onDark"
              onStatusChange={() => onCheckboxChange()}
            />
          </div>
        </div>

        {/* Info Section */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            alignItems: "flex-start",
          }}
        >
          {/* Date & Time Row */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
            }}
          >
            <p
              style={{
                fontSize: "16px",
                fontWeight: 400,
                lineHeight: "20px",
                color: "#D1D1D6",
                margin: 0,
              }}
            >
              By
            </p>
            <div
              style={{
                display: "flex",
                gap: "8px",
                alignItems: "center",
              }}
            >
              {/* Date Input */}
              <input
                type="text"
                value={dueDate}
                onChange={(e) => onDueDateChange(e.target.value)}
                style={{
                  height: "32px",
                  width: "auto",
                  minWidth: "fit-content",
                  padding: "0 8px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#F2F2F7",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "20px",
                  color: "#2C2C2E",
                  textAlign: "center",
                  outline: "none",
                }}
                size={dueDate.length || 12}
              />
              {/* Time Input */}
              <input
                type="text"
                value={time}
                onChange={(e) => onTimeChange(e.target.value)}
                style={{
                  height: "32px",
                  width: "auto",
                  minWidth: "fit-content",
                  padding: "0 8px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#F2F2F7",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "20px",
                  color: "#2C2C2E",
                  textAlign: "center",
                  outline: "none",
                }}
                size={time.length || 8}
              />
            </div>
          </div>

          {/* Time Estimate Row */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
              fontSize: "16px",
              fontWeight: 400,
              lineHeight: "20px",
            }}
          >
            <p
              style={{
                color: "#D1D1D6",
                margin: 0,
              }}
            >
              Time Estimate
            </p>
            <p
              style={{
                color: "#F9F9F9",
                margin: 0,
              }}
            >
              {timeEstimate}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

