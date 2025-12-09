"use client";

import { useState, useEffect } from "react";
import TopOrBottomBar from "../components/TopOrBottomBar";
import FloatingNavigationBar from "../components/FloatingNavigationBar";
import ActionCard from "../components/ActionCard";
import ActionDetail from "../components/ActionDetail";

// Example action cards data
const leftColumnCards = [
  {
    id: 1,
    title: "Pack essentials for your dorm/apartment",
    dueDate: "By Aug 28",
    variant: "task" as const,
    rotation: -1,
  },
  {
    id: 2,
    title: 'Capture a few "goodbye" photos',
    variant: "suggested" as const,
    rotation: 1,
  },
  {
    id: 3,
    title: "Compare U.S. phone plans",
    variant: "task" as const,
    rotation: -1,
  },
  {
    id: 4,
    title: "Get a MetroCard & Ride the Subway",
    variant: "task" as const,
    rotation: 1,
  },
  {
    id: 5,
    title: "Write a letter to your future self before leaving",
    variant: "suggested" as const,
    rotation: -1,
  },
  {
    id: 6,
    title: "Make a list of things you want to try / experience in New York",
    variant: "suggested" as const,
    rotation: 1,
  },
];

const rightColumnCards = [
  {
    id: 7,
    variant: "create" as const,
    rotation: 1,
  },
  {
    id: 8,
    title: "Prepare your important documents folder",
    dueDate: "By Aug 28",
    variant: "task" as const,
    rotation: -1,
  },
  {
    id: 9,
    title: "Prepare opening a U.S. bank account",
    dueDate: "By Aug 26",
    variant: "task" as const,
    rotation: 1,
  },
  {
    id: 10,
    title: "Plan one-on-one time with close friends or family",
    variant: "suggested" as const,
    rotation: -1,
  },
  {
    id: 11,
    title: "Buy U.S. plug adapters & portable charger",
    variant: "task" as const,
    rotation: 1,
  },
  {
    id: 12,
    title: "Update LinkedIn profile headline + location (optional)",
    variant: "task" as const,
    rotation: -1,
  },
  {
    id: 13,
    variant: "emptyState" as const,
    rotation: 1,
  },
];

type CheckboxStatus = "default" | "inProgress" | "completed";

export default function JourneyPage() {
    const [isActionDetailOpen, setIsActionDetailOpen] = useState(false);
    const [leftCards, setLeftCards] = useState(leftColumnCards);
    const [rightCards, setRightCards] = useState(rightColumnCards);
    
    // NEW: which card is currently open in the detail screen
    const [selectedAction, setSelectedAction] = useState<any | null>(null);
  
    // NEW: central checkbox state (one source of truth)
    const [checkboxStates, setCheckboxStates] = useState<
      Record<number, CheckboxStatus>
    >({});
  
    const getCheckboxStatus = (id: number): CheckboxStatus => {
      return checkboxStates[id] ?? "default"; // default for untouched cards
    };
  
    const toggleCheckbox = (id: number) => {
      setCheckboxStates((prev) => {
        const current = prev[id] ?? "default";
  
        let next: CheckboxStatus;
        if (current === "default") next = "inProgress";
        else if (current === "inProgress") next = "completed";
        else next = "default";
  
        return { ...prev, [id]: next };
      });
    };
  
          // Load journey data from localStorage on mount
  useEffect(() => {
    try {
      const storedJourney = localStorage.getItem("bridged_journey");
      if (storedJourney) {
        const parsedJourney = JSON.parse(storedJourney);
        if (parsedJourney.leftColumnCards) {
          setLeftCards(parsedJourney.leftColumnCards);
        }
        if (parsedJourney.rightColumnCards) {
          setRightCards(parsedJourney.rightColumnCards);
        }
      }
    } catch (error) {
      console.error("Failed to load journey data from localStorage:", error);
    }
  }, []);

  const handleCardClick = (card: any) => {
    // Only open detail for task and suggested variants
    if (card.variant === "task" || card.variant === "suggested") {
      setSelectedAction(card);
      setIsActionDetailOpen(true);
    }
  };

    // Right column: always pin "create" at the top and "emptyState" at the bottom
    const rightCardsForRender = [
        {
          id: 7,
          variant: "create" as const,
          title: "",
          dueDate: undefined,
          rotation: 1,
        },
        ...rightCards.filter(
          (card: any) => card.variant !== "create" && card.variant !== "emptyState"
        ),
      ];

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
        <div className="absolute inset-0 flex flex-col overflow-hidden">
          {/* Scrollable Content Area */}
          <div
            className="flex-1 overflow-y-auto"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {/* Top Section - My Journey Top Bar */}
            <TopOrBottomBar variant="my journey top bar" />

            {/* Action Cards Grid */}
            <div
              style={{
                padding: "0 16px 120px 16px",
                display: "flex",
                gap: "16px",
                justifyContent: "center",
              }}
            >
              {/* Left Column */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "36px",
                  alignItems: "center",
                }}
              >
               {[
                ...leftCards,
                {
                    id: 13,
                    variant: "emptyState",
                    title: "",
                    dueDate: undefined,
                    rotation: 1,
                },
                ].map((card: any, index) => (
                <ActionCard
                    key={card.variant === "emptyState" ? "left-emptyState" : `left-${card.id}`}
                    variant={card.variant}
                    title={card.title}
                    dueDate={card.dueDate}
                    checkboxStatus={
                    card.variant === "task" || card.variant === "suggested"
                        ? getCheckboxStatus(card.id)
                        : undefined
                    }
                    rotation={index % 2 === 0 ? 1 : -1}
                    onClick={
                    card.variant === "task" || card.variant === "suggested"
                        ? () => handleCardClick(card)
                        : undefined
                    }
                    onCheckboxToggle={
                    card.variant === "task" || card.variant === "suggested"
                        ? () => toggleCheckbox(card.id)
                        : undefined
                    }
                />
                ))}  
              </div>

              {/* Right Column (offset by 24px from top) */}
                <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "36px",
                    alignItems: "center",
                    paddingTop: "24px",
                }}
                >
                {rightCardsForRender.map((card: any, index) => (
                  <ActionCard
                    key={card.variant === "create" ? "right-create" : card.variant === "emptyState" ? "right-emptyState" : `right-${card.id}`}
                    variant={card.variant}
                    title={card.title}
                    dueDate={card.dueDate}
                    // Only show checkbox for task/suggested cards
                    checkboxStatus={
                      card.variant === "task" || card.variant === "suggested"
                        ? getCheckboxStatus(card.id)
                        : undefined
                    }
                    // Use card.rotation if present, otherwise alternate tilt
                    rotation={
                      card.rotation !== undefined
                        ? card.rotation
                        : index % 2 === 0
                        ? 1
                        : -1
                    }
                    // Only make card clickable (open detail) for task/suggested
                    onClick={
                      card.variant === "task" || card.variant === "suggested"
                        ? () => handleCardClick(card)
                        : undefined
                    }
                    // Only toggle checkbox for task/suggested
                    onCheckboxToggle={
                      card.variant === "task" || card.variant === "suggested"
                        ? () => toggleCheckbox(card.id)
                        : undefined
                    }
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Navigation - Fixed */}
          <div
            className="absolute left-0 right-0 flex justify-center"
            style={{ bottom: "36px" }}
          >
            <FloatingNavigationBar property="myjourney" background="bright" />
          </div>

          {/* Action Detail Overlay */}
            {isActionDetailOpen && selectedAction && (
            <ActionDetail
                action={selectedAction}
                checkboxStatus={getCheckboxStatus(selectedAction.id)}
                onCheckboxToggle={() => toggleCheckbox(selectedAction.id)}
                onClose={() => setIsActionDetailOpen(false)}
            />
            )}
        </div>
      </div>
    </main>
  );
}
