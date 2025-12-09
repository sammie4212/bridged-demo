export type ActionStep = {
  title: string;
  description: string;
};

export type ActionStepsCardProps = {
  steps: ActionStep[];
};

export default function ActionStepsCard({ steps }: ActionStepsCardProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "20px",
        borderRadius: "20px",
        backgroundColor: "rgba(0, 0, 0, 0.2)",
        width: "100%",
      }}
    >
      {/* Static Title */}
      <h3
        style={{
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: "20px",
          color: "#D1D1D6",
          margin: 0,
        }}
      >
        How it works
      </h3>

      {/* Dynamic Steps */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {steps.map((step, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            {/* Step Title (with number) */}
            <p
              style={{
                fontSize: "16px",
                fontWeight: 590,
                lineHeight: "20px",
                color: "#F9F9F9",
                margin: 0,
              }}
            >
              {index + 1}. {step.title}
            </p>

            {/* Step Description */}
            <p
              style={{
                fontSize: "16px",
                fontWeight: 400,
                lineHeight: "28px",
                color: "#F9F9F9",
                margin: 0,
                whiteSpace: "pre-wrap",
              }}
            >
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

