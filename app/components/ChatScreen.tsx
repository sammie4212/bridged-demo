import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import ChatBubble from "./ChatBubble";
import BottomSheet from "./BottomSheet";

// Chat Message Type
export type ChatMessage = {
  id: string;
  role: "bri" | "user";
  kind: "text" | "quickReply" | "journeyCard";
  text: string;
  quickReplies?: string[];
};

// Get only Bri messages from the script for step progression
const briMessages: ChatMessage[] = [
  {
    id: "bri-1",
    role: "bri",
    kind: "text",
    text: `Hey there! Welcome to Bridged—I'm Bri. I'll help you navigate your move with a personalized journey.

This chat will help me create one just for you, based on where you're coming from, what you're doing, and what matters most to you.

Let's start simple—what's your name?`,
  },
  {
    id: "bri-2",
    role: "bri",
    kind: "text",
    text: "Nice to meet you, {name}! Where are you moving from?",
  },
  {
    id: "bri-3",
    role: "bri",
    kind: "text",
    text: "{origin}—amazing! And where in the U.S. will you be living?",
  },
  {
    id: "bri-4",
    role: "bri",
    kind: "quickReply",
    text: "Nice! Have you already arrived, or are you still preparing for the move?",
    quickReplies: [
      "Not yet",
      "Less than a month ago",
      "1–6 months ago",
      "6 months – 1 year ago",
      "Over a year ago",
      "Other (type manually)",
    ],
  },
  {
    id: "bri-5",
    role: "bri",
    kind: "quickReply",
    text: `Exciting! Now let's talk about your visa—what's your current status?`,
    quickReplies: [
      "Student Visa (F-1)",
      "Work Visa (H-1B)",
      "Green Card",
      "Other (enter your visa type)",
    ],
  },
  {
    id: "bri-6",
    role: "bri",
    kind: "quickReply",
    text: "Got it! And are you starting as an undergrad, a master's student, or working on your PhD?",
    quickReplies: [
      "Undergrad (freshmen)",
      "Undergrad (transfer)",
      "Master's",
      "PhD",
    ],
  },
  {
    id: "bri-7",
    role: "bri",
    kind: "quickReply",
    text: `Lastly, what's your main goals for moving to the U.S.? Or is there anything else you'd like to share?`,
    quickReplies: [
      "Study & Graduate",
      "Find a Job in the U.S.",
      "Network & Make Friends",
      "Explore U.S. Culture",
      "Other (enter anything in mind)",
    ],
  },
  {
    id: "bri-8",
    role: "bri",
    kind: "journeyCard",
    text: `Alright, {name}—your personalized journey is ready!

I've grouped everything into goals based on your one-month move timeline. You can edit individual actions on each card, or return here to make bigger changes.

Tap below to check it out. Let's do this! 🎯`,
  },
];

// Full Onboarding Script (exported for reference)
export const onboardingScript = briMessages;

// Info Icon (3 dots)
const InfoIcon = () => (
  <svg width="16" height="4" viewBox="0 0 16 4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 4C1.45 4 0.979333 3.804 0.588 3.412C0.196 3.02067 0 2.55 0 2C0 1.45 0.196 0.979 0.588 0.587C0.979333 0.195667 1.45 0 2 0C2.55 0 3.02067 0.195667 3.412 0.587C3.804 0.979 4 1.45 4 2C4 2.55 3.804 3.02067 3.412 3.412C3.02067 3.804 2.55 4 2 4ZM8 4C7.45 4 6.97933 3.804 6.588 3.412C6.196 3.02067 6 2.55 6 2C6 1.45 6.196 0.979 6.588 0.587C6.97933 0.195667 7.45 0 8 0C8.55 0 9.021 0.195667 9.413 0.587C9.80433 0.979 10 1.45 10 2C10 2.55 9.80433 3.02067 9.413 3.412C9.021 3.804 8.55 4 8 4ZM14 4C13.45 4 12.979 3.804 12.587 3.412C12.1957 3.02067 12 2.55 12 2C12 1.45 12.1957 0.979 12.587 0.587C12.979 0.195667 13.45 0 14 0C14.55 0 15.021 0.195667 15.413 0.587C15.8043 0.979 16 1.45 16 2C16 2.55 15.8043 3.02067 15.413 3.412C15.021 3.804 14.55 4 14 4Z" fill="#48484A"/>
  </svg>
);

// Close Icon
const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.322695 11.697C-0.09918 12.1189 -0.119269 12.8722 0.33274 13.3041C0.764659 13.7561 1.52805 13.736 1.94993 13.3142L6.82158 8.44252L11.6932 13.3142C12.1252 13.7461 12.8685 13.7561 13.3004 13.3041C13.7524 12.8722 13.7423 12.1189 13.3104 11.6869L8.43877 6.81529L13.3104 1.95368C13.7423 1.51172 13.7524 0.768415 13.3004 0.336496C12.8685 -0.115513 12.1252 -0.105469 11.6932 0.326451L6.82158 5.1981L1.94993 0.326451C1.52805 -0.0954241 0.764659 -0.115513 0.33274 0.336496C-0.119269 0.768415 -0.09918 1.52176 0.322695 1.94364L5.19435 6.81529L0.322695 11.697Z" fill="#48484A"/>
  </svg>
);

// Add Icon
const AddIcon = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1.00195 8.36719H6.36328V13.7285C6.36328 14.2734 6.81152 14.7305 7.36523 14.7305C7.91895 14.7305 8.36719 14.2734 8.36719 13.7285V8.36719H13.7285C14.2734 8.36719 14.7305 7.91895 14.7305 7.36523C14.7305 6.81152 14.2734 6.36328 13.7285 6.36328H8.36719V1.00195C8.36719 0.457031 7.91895 0 7.36523 0C6.81152 0 6.36328 0.457031 6.36328 1.00195V6.36328H1.00195C0.457031 6.36328 0 6.81152 0 7.36523C0 7.91895 0.457031 8.36719 1.00195 8.36719Z" fill="#3A3A3C"/>
  </svg>
);

type ChatScreenProps = {
  onClose: () => void;
};

export default function ChatScreen({ onClose }: ChatScreenProps) {
  const router = useRouter();
  
  // Current step in the Bri messages (0 = first Bri message)
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  
  // Messages displayed in the chat
  const [messages, setMessages] = useState<ChatMessage[]>([briMessages[0]]);
  
  // Input field value
  const [inputValue, setInputValue] = useState("");
  
  // Store user answers for personalization
  const [answers, setAnswers] = useState<{
    name?: string;
    country?: string;
    usLocation?: string;
    moveTiming?: string;
    visaStatus?: string;
    educationLevel?: string;
    mainGoal?: string;
  }>({});

  // Loading state for final journey generation
  const [isGeneratingJourney, setIsGeneratingJourney] = useState(false);

  // Ref for auto-scrolling
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Check if we've reached the end of the script
  const isComplete = currentStepIndex >= briMessages.length - 1;

  // Check if user has completed the journey (journey card is present in messages)
  const hasCompletedJourney = messages.some((msg) => msg.kind === "journeyCard");

  // Replace placeholders in Bri messages with actual answers
  const personalizeMessage = (text: string): string => {
    let personalized = text;
    if (answers.name) {
      personalized = personalized.replace(/{name}/g, answers.name);
    }
    if (answers.country) {
      personalized = personalized.replace(/{origin}/g, answers.country);
    }
    return personalized;
  };

// Generate journey from user answers (calls OpenAI via API route)
const generateJourneyFromAnswers = async (userAnswers: typeof answers) => {
    console.log("Generating journey from answers:", userAnswers);
  
    // Only run in the browser
    if (typeof window === "undefined") return false;
  
    try {
      const res = await fetch("/api/generate-journey", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ answers: userAnswers }),
      });
  
      if (!res.ok) {
        console.error(
          "Failed to generate journey:",
          res.status,
          res.statusText
        );
        return false;
      }
  
      const journey = await res.json();
  
      try {
        localStorage.setItem("bridged_journey", JSON.stringify(journey));
        console.log("Saved journey from API:", journey);
        return true;
      } catch (storageError) {
        console.error("Failed to save journey to localStorage:", storageError);
        return false;
      }
    } catch (error) {
      console.error("Error calling /api/generate-journey:", error);
      return false;
    }
  };

    // Handle user response (from chip click or text input)
    const handleUserResponse = async (text: string) => {
        if (!text.trim() || isComplete) return;
    
        // Store answer based on current step
        const newAnswers = { ...answers };
        switch (currentStepIndex) {
          case 0: // Name question
            newAnswers.name = text;
            break;
          case 1: // Country question
            newAnswers.country = text;
            break;
          case 2: // US Location question
            newAnswers.usLocation = text;
            break;
          case 3: // Move timing question
            newAnswers.moveTiming = text;
            break;
          case 4: // Visa status question
            newAnswers.visaStatus = text;
            break;
          case 5: // Education level question
            newAnswers.educationLevel = text;
            break;
          case 6: // Main goal question
            newAnswers.mainGoal = text;
            break;
        }
        setAnswers(newAnswers);
    
        // Create user message
        const userMessage: ChatMessage = {
          id: `user-${Date.now()}`,
          role: "user",
          kind: "text",
          text: text.trim(),
        };
    
        // 🔚 SPECIAL CASE: final question (bri-7, index 6)
        if (currentStepIndex === 6) {
          // 1) Show user message + loading Bri bubble
          const loadingMessage: ChatMessage = {
            id: "bri-loading",
            role: "bri",
            kind: "text",
            text: "Putting your journey together...",
          };
    
          setMessages((prev) => [...prev, userMessage, loadingMessage]);
          setIsGeneratingJourney(true);
          setInputValue("");
    
          // 2) Call the API and wait
          const success = await generateJourneyFromAnswers(newAnswers);
          setIsGeneratingJourney(false);
    
          // 3) Then show final Bri message + journey card (bri-8 template)
          const journeyTemplate = briMessages[7]; // bri-8
          let finalText = personalizeMessage(journeyTemplate.text);
    
          if (newAnswers.name) {
            finalText = finalText.replace(/{name}/g, newAnswers.name);
          }
          if (newAnswers.country) {
            finalText = finalText.replace(/{origin}/g, newAnswers.country);
          }
    
          const finalBriMessage: ChatMessage = {
            ...journeyTemplate,
            text: finalText,
          };
          
          setMessages((prev) => {
            const updated = [...prev];
          
            // Find the loading message we added earlier
            const loadingIndex = updated.findIndex((m) => m.id === "bri-loading");
          
            if (loadingIndex !== -1) {
              // Replace the loading bubble with the final Bri message
              updated[loadingIndex] = finalBriMessage;
            } else {
              // Fallback: if for some reason it's not found, just append
              updated.push(finalBriMessage);
            }
          
            return updated;
          });
          
          setCurrentStepIndex(7); // mark as complete
    
          return; // ✅ stop here, skip generic next-step logic
        }
    
        // 👉 For all earlier steps, keep your existing progression logic
    
        // Get next Bri message
        let nextStepIndex = currentStepIndex + 1;
    
        // ✅ Special handling after the visa question (bri-5, index 4)
        if (
          currentStepIndex === 4 &&
          (text === "Green Card" || text === "Other (enter your visa type)")
        ) {
          // Skip bri-6 (index 5) and go straight to bri-7 (index 6)
          nextStepIndex = 6;
        }
    
        if (nextStepIndex < briMessages.length) {
          const nextBriMessage = { ...briMessages[nextStepIndex] };
    
          // ✅ Customize bri-6 when visa is Work Visa (H-1B)
          if (nextStepIndex === 5 && newAnswers.visaStatus === "Work Visa (H-1B)") {
            nextBriMessage.text =
              "Got it! What best describes your current work situation?";
            nextBriMessage.quickReplies = [
              "Early-career (0–3 years)",
              "Mid-career (3–8 years)",
              "Senior (8+ years)",
              "Career switcher",
              "Other (type manually)",
            ];
          }
    
          // Personalize the message text
          nextBriMessage.text = personalizeMessage(nextBriMessage.text);
          if (newAnswers.name) {
            nextBriMessage.text = nextBriMessage.text.replace(
              /{name}/g,
              newAnswers.name
            );
          }
          if (newAnswers.country) {
            nextBriMessage.text = nextBriMessage.text.replace(
              /{origin}/g,
              newAnswers.country
            );
          }
    
          setMessages((prev) => [...prev, userMessage, nextBriMessage]);
          setCurrentStepIndex(nextStepIndex);
        } else {
          // End of script, just add user message
          setMessages((prev) => [...prev, userMessage]);
        }
    
        // Clear input
        setInputValue("");
      };

  // Handle chip click
  const handleQuickReplyClick = (reply: string) => {
    handleUserResponse(reply);
  };

  // Handle form submit (Enter key or send button)
  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (inputValue.trim()) {
      handleUserResponse(inputValue);
    }
  };

  return (
    <BottomSheet variant="bright">
      {/* Top Bar */}
      <div
        className="relative w-full shrink-0"
        style={{
          height: "102px",
          backdropFilter: "blur(21px)",
          WebkitBackdropFilter: "blur(21px)",
          background: `radial-gradient(
            ellipse at 0% 0%,
            rgba(255, 255, 255, 0.4) 0%,
            rgba(255, 255, 255, 0) 50%
          )`,
          boxShadow: "-5px -5px 250px 0px rgba(255, 255, 255, 0.02) inset",
        }}
      >
        <div
          className="absolute flex items-center justify-between"
          style={{
            left: "16px",
            top: "64px",
            width: "361px",
          }}
        >
          {/* Info Icon */}
          <button
            className="flex items-center justify-center"
            style={{ width: "32px", height: "32px" }}
          >
            <InfoIcon />
          </button>

          {/* Title */}
          <span
            style={{
              fontSize: "16px",
              fontWeight: 590,
              lineHeight: "20px",
              color: "#3A3A3C",
            }}
          >
            Chat with Bri
          </span>

          {/* Close Icon */}
          <button
            className="flex items-center justify-center"
            style={{ width: "32px", height: "32px" }}
            onClick={() => {
              if (hasCompletedJourney) {
                router.push("/journey");
              } else {
                onClose();
              }
            }}
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      {/* Chat Content Area - Scrollable */}
      <div
        className="flex-1 relative overflow-y-auto"
        style={{
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {messages.map((message, index) => {
          // Only show quick replies on the last Bri message
          const isLastMessage = index === messages.length - 1;
          const showQuickReplies = isLastMessage && message.role === "bri" && message.quickReplies;
          
          return (
            <ChatBubble
              key={message.id}
              role={message.role}
              text={message.text}
              kind={message.kind}
              quickReplies={showQuickReplies ? message.quickReplies : undefined}
              onQuickReplyClick={handleQuickReplyClick}
            />
          );
        })}
        <div ref={chatEndRef} />
      </div>

      {/* Bottom Bar */}
      <form
        onSubmit={handleSubmit}
        className="relative w-full flex items-center gap-2 shrink-0"
        style={{
          padding: "12px 16px 56px 16px",
          backdropFilter: "blur(21px)",
          WebkitBackdropFilter: "blur(21px)",
          background: `radial-gradient(
            ellipse at 0% 0%,
            rgba(255, 255, 255, 0.4) 0%,
            rgba(255, 255, 255, 0) 50%
          )`,
          boxShadow: "-5px -5px 250px 0px rgba(255, 255, 255, 0.02) inset",
        }}
      >
        {/* Add Button */}
        <button
          type="button"
          className="flex items-center justify-center shrink-0"
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            border: "1.5px solid #E5E5EA",
            background: "transparent",
          }}
        >
          <AddIcon />
        </button>

        {/* Message Input Field */}
        <div
          className="flex-1 flex items-center justify-between"
          style={{
            padding: "8px 12px 8px 20px",
            borderRadius: "80px",
            border: "1px solid #E5E5EA",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            background: "rgba(255, 255, 255, 0.5)",
          }}
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Message to Bri"
            disabled={isComplete}
            style={{
              flex: 1,
              fontSize: "16px",
              fontWeight: 400,
              lineHeight: "28px",
              color: "#2C2C2E",
              background: "transparent",
              border: "none",
              outline: "none",
            }}
          />
          <button
            type="submit"
            className="flex items-center justify-center"
            style={{ width: "28px", height: "28px" }}
            disabled={!inputValue.trim() || isComplete}
            >
            <img
                src="/chat-voice.svg"
                alt="Voice input"
                width={24}
                height={24}
                style={{ display: "block" }}
            />
            </button>
        </div>
      </form>
    </BottomSheet>
  );
}
