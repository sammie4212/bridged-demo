import MyJourneyCard from "./MyJourneyCard";

// Bri Avatar - Blue dot
const BriAvatar = () => (
  <div
    style={{
      width: "28px",
      height: "28px",
      borderRadius: "50%",
      backgroundColor: "#4C90E3",
      flexShrink: 0,
    }}
  />
);

// Quick Reply Chip
function QuickReplyChip({
  text,
  onClick,
}: {
  text: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "4px 8px",
        borderRadius: "8px",
        border: "1px solid #D1D1D6",
        background: "transparent",
        fontSize: "15px",
        lineHeight: "20px",
        fontWeight: 400,
        color: "#2C2C2E",
        cursor: "pointer",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </button>
  );
}

type ChatBubbleProps = {
  role: "bri" | "user";
  text: string;
  kind?: "text" | "quickReply" | "journeyCard";
  quickReplies?: string[];
  onQuickReplyClick?: (reply: string) => void;
};

export default function ChatBubble({
  role,
  text,
  kind = "text",
  quickReplies,
  onQuickReplyClick,
}: ChatBubbleProps) {
    const isBriLoadingMessage =
    role === "bri" && text.startsWith("Putting your journey together");
    
  // User bubble - right aligned, yellow background
  if (role === "user") {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end", // bubble stays on the right
          width: "100%",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "flex-start",   // let text define height naturally
            justifyContent: "flex-start", // no centering
            padding: "8px 16px",
            borderRadius: "20px",        // more natural bubble shape
            backgroundColor: "#FFFBE9",
            maxWidth: "80%",
          }}
        >
          <p
            style={{
              fontSize: "16px",
              lineHeight: "28px",
              fontWeight: 400,
              color: "#2C2C2E",
              margin: 0,
              textAlign: "left",        // left-aligned text
              whiteSpace: "pre-wrap",   // preserves line breaks
              wordBreak: "break-word",  // prevents overflow
            }}
          >
            {text}
          </p>
        </div>
      </div>
    );
  }

  // Bri bubble - left aligned with avatar
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        alignItems: "flex-start",
        width: "100%",
      }}
    >
      {/* Avatar */}
      <BriAvatar />

      {/* Content Wrapper */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          flex: 1,
          minWidth: 0,
        }}
      >
        {/* Message Text */}
        <p
          style={{
            fontSize: "16px",
            lineHeight: "28px",
            fontWeight: 400,
            color: isBriLoadingMessage ? "#636366" : "#2C2C2E",
            margin: 0,
            whiteSpace: "pre-wrap",
          }}
        >
          {isBriLoadingMessage ? (
            <span className="bri-shimmer-text">{text}</span>
          ) : (
            text
          )}
        </p>

        {/* Quick Replies */}
        {quickReplies && quickReplies.length > 0 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              alignItems: "flex-start",
            }}
          >
            {quickReplies.map((reply, index) => (
              <QuickReplyChip
                key={index}
                text={reply}
                onClick={() => onQuickReplyClick?.(reply)}
              />
            ))}
          </div>
        )}

        {/* Journey Card (for kind === "journeyCard") */}
        {kind === "journeyCard" && <MyJourneyCard />}
      </div>
    </div>
  );
}
