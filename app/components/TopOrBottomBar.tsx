"use client";

import { useRouter } from "next/navigation";
import Button from "./Button";

// Icons
const MenuIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="16" r="2" fill="#3A3A3C" />
    <circle cx="16" cy="16" r="2" fill="#3A3A3C" />
    <circle cx="24" cy="16" r="2" fill="#3A3A3C" />
  </svg>
);

const CloseIcon = ({ color = "#3A3A3C" }: { color?: string }) => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 10L22 22M22 10L10 22" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const AddIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="22" cy="22" r="21" stroke="#E5E5EA" strokeWidth="2" />
    <path d="M22 14V30M14 22H30" stroke="#E5E5EA" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const VoiceIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="4" width="8" height="14" rx="4" stroke="#8E8E93" strokeWidth="2" />
    <path d="M6 13C6 17.4183 9.58172 21 14 21C18.4183 21 22 17.4183 22 13" stroke="#8E8E93" strokeWidth="2" strokeLinecap="round" />
    <path d="M14 21V24M11 24H17" stroke="#8E8E93" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const AddNewIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="9" cy="9" r="8" stroke="#F9F9F9" strokeWidth="1.5" strokeDasharray="3 3" />
    <path d="M9 5V13M5 9H13" stroke="#F9F9F9" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const NowDot = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="11" cy="11" r="8" fill="#5D99D9" stroke="#F9F9F9" strokeWidth="3" />
  </svg>
);

// Props
type TopOrBottomBarProps = {
  variant?: "chat bottom bar" | "chat top bar" | "my journey top bar" | "overview top bar";
  className?: string;
};

export default function TopOrBottomBar({ variant = "chat top bar", className = "" }: TopOrBottomBarProps) {
  const router = useRouter();

  // My Journey Top Bar
  if (variant === "my journey top bar") {
    return (
      <div
        className={`flex flex-col items-center w-[393px] ${className}`}
        style={{
          padding: "80px 0 32px 0",
          gap: "16px",
        }}
      >
        {/* Gradient Title */}
        <h1
          className="text-center text-[30px] font-bold leading-10 tracking-[-0.75px] w-full"
          style={{
            fontFamily: "'Epilogue', sans-serif",
            background: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.65) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Your August,
          <br />
          one step at a time
        </h1>
        <div onClick={() => router.push("/overview")} style={{ cursor: "pointer" }}>
          <Button variant="secondary" state="default" size="m">
            See Full Journey
          </Button>
        </div>
      </div>
    );
  }

  // Chat Bottom Bar
  if (variant === "chat bottom bar") {
    return (
      <div
        className={`flex gap-2 items-center pb-14 pt-3 px-4 w-[393px] ${className}`}
        style={{
          backdropFilter: "blur(21px)",
          WebkitBackdropFilter: "blur(21px)",
          background: "radial-gradient(ellipse at 0% 0%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 50%)",
          boxShadow: "-5px -5px 250px 0px rgba(255, 255, 255, 0.02) inset",
        }}
      >
        <AddIcon />
        <div
          className="flex-1 flex items-center justify-between border border-[#E5E5EA] rounded-[80px] pl-5 pr-3 py-2"
          style={{
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        >
          <span className="text-[16px] text-[#8E8E93] leading-7">Message to Bri</span>
          <VoiceIcon />
        </div>
      </div>
    );
  }

  // Overview Top Bar
  if (variant === "overview top bar") {
    return (
      <div className={`flex flex-col gap-10 items-start pb-5 pt-[72px] px-0 w-[393px] ${className}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 w-full">
          <h2 className="text-[24px] text-[#F2F2F7] font-semibold leading-[30px] tracking-[-0.06px]">
            My Journey
          </h2>
          <CloseIcon color="#F2F2F7" />
        </div>
        {/* Timeline */}
        <div className="flex flex-col items-start w-full relative">
          {/* Lines */}
          <div className="w-full h-0 relative py-3">
            <div className="absolute top-1/2 left-4 right-0 h-[2px] border-t-2 border-dashed border-[#F9F9F9]/30" />
            <div className="absolute top-1/2 left-0 w-10 h-[2px] bg-[#F9F9F9]" />
          </div>
          {/* Dots */}
          <div className="flex gap-16 items-end px-4">
            <div className="flex flex-col gap-2 items-center w-10">
              <NowDot />
              <span className="text-[16px] text-[#F9F9F9] font-semibold leading-5">2025</span>
            </div>
            <div className="flex flex-col gap-2 items-center">
              <AddNewIcon />
              <span className="text-[16px] text-[#F9F9F9] font-semibold leading-5">2026</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chat Top Bar (default)
  return (
    <div
      className={`h-[102px] relative w-[393px] ${className}`}
      style={{
        backdropFilter: "blur(21px)",
        WebkitBackdropFilter: "blur(21px)",
        background: "radial-gradient(ellipse at 0% 0%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 50%)",
        boxShadow: "-5px -5px 250px 0px rgba(255, 255, 255, 0.02) inset",
      }}
    >
      <div className="absolute flex items-center justify-between left-4 top-16 w-[361px]">
        <MenuIcon />
        <span className="text-[16px] text-[#3A3A3C] font-semibold leading-5">Chat with Bri</span>
        <CloseIcon />
      </div>
    </div>
  );
}
