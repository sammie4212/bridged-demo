"use client";

import { useRouter } from "next/navigation";
import FloatingNavigationBar from "../components/FloatingNavigationBar";
import GoalDropdown from "../components/GoalDropdown";

// Close Icon (reused from ChatScreen)
const CloseIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.322695 11.697C-0.09918 12.1189 -0.119269 12.8722 0.33274 13.3041C0.764659 13.7561 1.52805 13.736 1.94993 13.3142L6.82158 8.44252L11.6932 13.3142C12.1252 13.7461 12.8685 13.7561 13.3004 13.3041C13.7524 12.8722 13.7423 12.1189 13.3104 11.6869L8.43877 6.81529L13.3104 1.95368C13.7423 1.51172 13.7524 0.768415 13.3004 0.336496C12.8685 -0.115513 12.1252 -0.105469 11.6932 0.326451L6.82158 5.1981L1.94993 0.326451C1.52805 -0.0954241 0.764659 -0.115513 0.33274 0.336496C-0.119269 0.768415 -0.09918 1.52176 0.322695 1.94364L5.19435 6.81529L0.322695 11.697Z"
      fill="#F2F2F7"
    />
  </svg>
);

// Now Dot (current year indicator) - timeline-now.svg
const NowDot = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12Z"
      fill="#5D99D9"
    />
    <path
      d="M1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12Z"
      stroke="#F9F9F9"
      strokeWidth="2"
    />
    <circle cx="12" cy="12" r="7" fill="#F9F9F9" />
  </svg>
);

// Add New Dot (future year indicator) - timeline-create.svg
const AddNewDot = () => (
  <svg
    width="19"
    height="19"
    viewBox="0 0 19 19"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="9" cy="9.43359" r="7" fill="#619CDB" />
    <path
      d="M9.08789 18.1758C14.0713 18.1758 18.1846 14.0625 18.1846 9.08789C18.1846 4.11328 14.0625 0 9.0791 0C4.10449 0 0 4.11328 0 9.08789C0 14.0625 4.11328 18.1758 9.08789 18.1758ZM4.83398 9.09668C4.83398 8.57812 5.20312 8.21777 5.71289 8.21777H8.21777V5.71289C8.21777 5.20312 8.56934 4.84277 9.07031 4.84277C9.58887 4.84277 9.94922 5.20312 9.94922 5.71289V8.21777H12.4629C12.9639 8.21777 13.333 8.57812 13.333 9.09668C13.333 9.59766 12.9639 9.95801 12.4629 9.95801H9.94922V12.4629C9.94922 12.9639 9.58887 13.333 9.07031 13.333C8.56934 13.333 8.21777 12.9639 8.21777 12.4629V9.95801H5.71289C5.20312 9.95801 4.83398 9.59766 4.83398 9.09668Z"
      fill="#F2F2F7"
    />
  </svg>
);

// Stamp component - PNG files already include border, image, and label
type StampProps = {
  imageSrc: string;
  opacity?: number;
  isActive?: boolean;
  onClick?: () => void;
};

function Stamp({ imageSrc, opacity = 1, isActive = false, onClick }: StampProps) {
  const WrapperComponent = isActive ? "button" : "div";

  return (
    <WrapperComponent
      onClick={isActive ? onClick : undefined}
      style={{
        position: "relative",
        flex: "1 1 0",
        minWidth: 0,
        minHeight: 0,
        aspectRatio: "330 / 438",
        opacity,
        cursor: isActive ? "pointer" : "default",
        border: "none",
        background: "transparent",
        padding: 0,
      }}
    >
      <img
        src={imageSrc}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          pointerEvents: "none",
        }}
      />
    </WrapperComponent>
  );
}

// Static stamp data - PNGs already include everything (border, image, month label)
const stampRows = [
  // Row 1
  [
    { imageSrc: "/stamp-active.png", isActive: true },
    { imageSrc: "/stamp-inactive-2.png", isActive: false },
    { imageSrc: "/stamp-inactive-1.png", isActive: false },
  ],
  // Row 2
  [
    { imageSrc: "/stamp-inactive-3.png", isActive: false },
    { imageSrc: "/stamp-inactive-4.png", isActive: false },
    { imageSrc: "/stamp-inactive-1.png", opacity: 0, isActive: false }, // Hidden stamp to maintain sizing
  ],
];

export default function OverviewPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#1a1a1a] py-10">
      {/* Mobile Frame Container */}
      <div className="w-[393px] h-[852px] rounded-[40px] overflow-hidden shadow-2xl relative">
        {/* Layer 1: Base Blue Color */}
        <div className="absolute inset-0 bg-[#69A6F7]" />

        {/* Layer 2: Cloud Background Image (60% opacity) */}
        <img
          src="/background.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />

        {/* Layer 3: Blur + Gradient + Shadow Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(104, 161, 222, 0.01) 0%, rgba(104, 161, 222, 0.04) 100%)",
            boxShadow: "-5px -5px 250px 0 rgba(255, 255, 255, 0.02) inset",
            backdropFilter: "blur(21px)",
            WebkitBackdropFilter: "blur(21px)",
          }}
        />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col">
          {/* Header + Timeline Section */}
          <div
            style={{
              padding: "72px 0 20px 0",
              display: "flex",
              flexDirection: "column",
              gap: "40px",
            }}
          >
            {/* Header (Title + Close) */}
            <div
              style={{
                padding: "0 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <h1
                style={{
                  fontSize: "24px",
                  fontWeight: 590,
                  lineHeight: "30px",
                  letterSpacing: "-0.06px",
                  color: "#F2F2F7",
                  margin: 0,
                }}
              >
                My Full Journey
              </h1>
              <button
                onClick={() => router.push("/journey")}
                style={{
                  width: "32px",
                  height: "32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <CloseIcon />
              </button>
            </div>

            {/* Roadmap Timeline */}
            <div
              style={{
                position: "relative",
                paddingBottom: "24px",
              }}
            >
              {/* Line Container - Full width, no padding */}
              <div
                style={{
                  padding: "12px 0",
                  marginBottom: "-24px",
                }}
              >
                {/* Dashed Line - Full width */}
                <div
                  style={{
                    position: "relative",
                    height: "0",
                    width: "100%",
                  }}
                >
                  <svg
                    style={{
                      position: "absolute",
                      top: "-2px",
                      left: "0",
                      right: "0",
                      height: "2px",
                      width: "100%",
                    }}
                  >
                    <line
                      x1="0"
                      y1="1"
                      x2="100%"
                      y2="1"
                      stroke="rgba(249, 249, 249, 0.3)"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                    />
                  </svg>
                </div>

                {/* Solid Line - 41px width */}
                <div
                  style={{
                    position: "relative",
                    height: "0",
                    width: "41px",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "-2px",
                      left: "0",
                      right: "0",
                      height: "2px",
                      backgroundColor: "#F9F9F9",
                    }}
                  />
                </div>
              </div>

              {/* Two Dots - With 16px padding */}
              <div
                style={{
                  padding: "0 16px",
                  display: "flex",
                  gap: "64px",
                  alignItems: "flex-end",
                  marginBottom: "-24px",
                }}
              >
                {/* 2025 */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                    width: "40px",
                  }}
                >
                  <NowDot />
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 590,
                      lineHeight: "20px",
                      color: "#F9F9F9",
                    }}
                  >
                    2025
                  </span>
                </div>

                {/* 2026 */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <AddNewDot />
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 590,
                      lineHeight: "20px",
                      color: "#F9F9F9",
                    }}
                  >
                    2026
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Overview Content */}
          <div
            style={{
              padding: "0 16px",
              display: "flex",
              flexDirection: "column",
              gap: "22px",
            }}
          >
            {/* Goal Dropdown */}
            <GoalDropdown />

            {/* Stamps Grid */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {stampRows.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  style={{
                    display: "flex",
                    gap: "16px",
                    width: "100%",
                  }}
                >
                  {row.map((stamp, colIndex) => (
                    <Stamp 
                      key={`${rowIndex}-${colIndex}`} 
                      imageSrc={stamp.imageSrc}
                      opacity={stamp.opacity}
                      isActive={stamp.isActive}
                      onClick={() => router.push("/journey")}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation - Fixed */}
          <div
            className="absolute left-0 right-0 flex justify-center"
            style={{ bottom: "36px" }}
          >
            <FloatingNavigationBar property="myjourney" background="bright" />
          </div>
        </div>
      </div>
    </main>
  );
}

