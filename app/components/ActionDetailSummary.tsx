export type ActionDetailSummaryProps = {
  summary: string;
};

export default function ActionDetailSummary({ summary }: ActionDetailSummaryProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        width: "100%",
      }}
    >
      <p
        style={{
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: "28px",
          color: "#F9F9F9",
          margin: 0,
          width: "100%",
        }}
      >
        {summary}
      </p>
    </div>
  );
}

