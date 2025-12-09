type ButtonProps = {
  variant?: "primary" | "secondary";
  state?: "default" | "selected";
  size?: "m";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export default function Button({
  variant = "primary",
  state = "default",
  size = "m",
  children,
  className = "",
  onClick,
}: ButtonProps) {
  // Base styles for all buttons
  const baseStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    padding: "8px 12px",
    borderRadius: "80px",
    fontSize: "15px",
    lineHeight: "20px",
    fontWeight: 400,
    whiteSpace: "nowrap",
    cursor: "pointer",
    border: "none",
    outline: "none",
  };

  // Primary + Default
  if (variant === "primary" && state === "default") {
    return (
      <button
        className={className}
        style={{
          ...baseStyles,
          backgroundColor: "#2C2C2E",
          color: "#F9F9F9",
        }}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }

  // Primary + Selected
  if (variant === "primary" && state === "selected") {
    return (
      <button
        className={className}
        style={{
          ...baseStyles,
          backgroundColor: "#48484A",
          color: "#F9F9F9",
        }}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }

  // Secondary + Default
  if (variant === "secondary" && state === "default") {
    return (
      <button
        className={className}
        style={{
          ...baseStyles,
          backgroundColor: "transparent",
          color: "#F9F9F9",
          border: "1px solid #D1D1D6",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }

  // Secondary + Selected
  if (variant === "secondary" && state === "selected") {
    return (
      <button
        className={className}
        style={{
          ...baseStyles,
          backgroundColor: "#F2F2F7",
          color: "#2C2C2E",
          border: "1px solid #D1D1D6",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }

  // Default fallback (primary + default)
  return (
    <button
      className={className}
      style={{
        ...baseStyles,
        backgroundColor: "#2C2C2E",
        color: "#F9F9F9",
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

