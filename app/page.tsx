"use client";

import { useState } from "react";
import Image from "next/image";
import TopOrBottomBar from "./components/TopOrBottomBar";
import Button from "./components/Button";
import FloatingNavigationBar from "./components/FloatingNavigationBar";
import ChatScreen from "./components/ChatScreen";

// Banner Card
function BannerCard({ onClick }: { onClick: () => void }) {
  // Handle keyboard activation for accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    // Banner Wrapper - 16px padding left/right
    <div style={{ padding: "0 16px" }}>
      {/* Banner */}
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        className="relative overflow-hidden w-full text-left"
        style={{
          padding: "20px",
          borderRadius: "20px",
          boxShadow: "0px 4px 8px 0px rgba(0, 0, 0, 0.05)",
          cursor: "pointer",
        }}
      >
        {/* Background Layer */}
        <div className="absolute inset-0 pointer-events-none" style={{ borderRadius: "20px" }}>
          {/* Image */}
          <Image
            src="/banner.png"
            alt=""
            fill
            className="object-cover"
            style={{ opacity: 0.7, borderRadius: "20px" }}
            sizes="361px"
            priority
          />
          {/* Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              borderRadius: "20px",
              background: "radial-gradient(ellipse 80% 100% at 24% 19%, rgba(249, 249, 249, 1.2) 2%, rgba(249, 249, 249, 0.6) 100%)",
              opacity: 0.9,
            }}
          />
        </div>

        {/* Content */}
        <div
          className="relative w-full"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "32px",
            alignItems: "flex-start",
          }}
        >
          {/* Text */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              width: "100%",
            }}
          >
            <p
              style={{
                fontSize: "15px",
                lineHeight: "20px",
                fontWeight: 590,
                color: "#48484A",
                margin: 0,
              }}
            >
              Chat with Bri to get
            </p>
            <h2
              style={{
                fontSize: "24px",
                lineHeight: "30px",
                letterSpacing: "-0.06px",
                fontWeight: 590,
                color: "#2C2C2E",
                margin: 0,
              }}
            >
              Bite-sized Guidances to Achieve your Goals &amp; Navigate Ambiguity
            </h2>
          </div>

          {/* Button */}
          <Button variant="primary" state="default" size="m">
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);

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
            background: 'radial-gradient(50% 50% at 50% 50%, rgba(104, 161, 222, 0.01) 0%, rgba(104, 161, 222, 0.04) 100%)',
            boxShadow: '-5px -5px 250px 0 rgba(255, 255, 255, 0.02) inset',
            backdropFilter: 'blur(21px)',
            WebkitBackdropFilter: 'blur(21px)',
          }}
        />

        {/* Home Screen Content */}
        {!isChatOpen && (
          <div className="absolute inset-0 flex flex-col">
            {/* Top Section - My Journey Top Bar */}
            <TopOrBottomBar variant="my journey top bar" />

            {/* Banner Card */}
            <BannerCard onClick={() => setIsChatOpen(true)} />

            {/* Bottom Navigation - property=myjourney, background=bright */}
            <div
              className="absolute left-0 right-0 flex justify-center"
              style={{ bottom: "36px" }}
            >
              <FloatingNavigationBar property="myjourney" background="bright" />
            </div>
          </div>
        )}

        {/* Chat Screen Overlay */}
        {isChatOpen && (
          <ChatScreen onClose={() => setIsChatOpen(false)} />
        )}
      </div>
    </main>
  );
}
