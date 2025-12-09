import { ReactNode } from "react";

type BottomSheetProps = {
  variant?: "bright" | "dark";
  children: ReactNode;
};

export default function BottomSheet({ variant = "dark", children }: BottomSheetProps) {
  // Bright variant - for Chat screen
  if (variant === "bright") {
    return (
    <div className="absolute inset-0 flex flex-col bridged-bottomsheet-overlay">
        {/* White Glass Blur Background */}
        <div
          className="absolute inset-0"
          style={{
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            background: `radial-gradient(
              ellipse 60% 80% at 56% 41%,
              rgba(249, 249, 249, 0.5) 0%,
              rgba(249, 249, 249, 0.8) 30%,
              rgba(249, 249, 249, 1) 100%
            )`,
            opacity: 0.9,
          }}
        />
        
        {/* Content */}
        <div className="relative flex flex-col h-full bridged-bottomsheet-sheet">
          {children}
        </div>
      </div>
    );
  }

  // Dark variant - for Action Detail screen
  return (
    <div className="absolute inset-0 flex flex-col bridged-bottomsheet-overlay">
      {/* Dark Glass Blur Background */}
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "blur(44px)",
          WebkitBackdropFilter: "blur(44px)",
          background: "linear-gradient(4deg, rgba(44, 44, 44, 0.12) -70.51%, rgba(44, 44, 44, 0.54) 120.47%), rgba(44, 44, 44, 0.40)",
        }}
      />
      
      {/* Content */}
      <div className="relative flex flex-col h-full bridged-bottomsheet-sheet">
        {children}
      </div>
    </div>
  );
}

