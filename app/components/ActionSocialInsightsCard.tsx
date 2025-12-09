export type ActionSocialInsightsCardProps = {
  summary: string;
};

export default function ActionSocialInsightsCard({ summary }: ActionSocialInsightsCardProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0",
        alignItems: "flex-start",
        padding: "24px 20px 28px 20px",
        borderRadius: "20px",
        backgroundColor: "rgba(0, 0, 0, 0.2)",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          alignItems: "flex-start",
          width: "100%",
        }}
      >
        {/* Static Header */}
        <p
          style={{
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "20px",
            color: "#D1D1D6",
            margin: 0,
          }}
        >
          What others say
        </p>

        {/* Dynamic Summary Paragraph */}
        <p
          style={{
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "28px",
            color: "#F9F9F9",
            margin: 0,
            width: "100%",
            whiteSpace: "pre-wrap",
          }}
        >
          {summary}
        </p>

        {/* Static Caption */}
        <p
          style={{
            fontSize: "13px",
            fontWeight: 400,
            lineHeight: "16px",
            letterSpacing: "0.026px",
            color: "#D1D1D6",
            margin: 0,
            width: "100%",
          }}
        >
          AI-generated summary from reflections
        </p>
      </div>
    </div>
  );
}

