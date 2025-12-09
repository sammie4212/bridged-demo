"use client";

import BottomSheet from "./BottomSheet";
import ActionDetailHeader from "./ActionDetailHeader";
import ActionDetailSummary from "./ActionDetailSummary";
import ActionStepsCard from "./ActionStepsCard";
import ActionSocialInsightsCard from "./ActionSocialInsightsCard";
import { type CheckboxStatus } from "./Checkbox";
import { useState } from "react";

type ActionDetailAction = {
  id?: number;
  goal?: string;
  title?: string;
  dueDate?: string;
  timeEstimate?: string;
  summary?: string;
  // steps coming from the API: array of strings like "1. Do X..."
  steps?: string[];
  // social insights coming from the API
  socialInsights?: string;
};

type ActionDetailProps = {
  action: ActionDetailAction;
  checkboxStatus: CheckboxStatus;
  onCheckboxToggle: () => void;
  onClose: () => void;
};

export default function ActionDetail({
  action,
  checkboxStatus,
  onCheckboxToggle,
  onClose,
}: ActionDetailProps) {
  // Initialize local editable date/time (UI-only)
  const [dueDate, setDueDate] = useState(action.dueDate ?? "Aug 28, 2025");
  const [time, setTime] = useState("10:00 PM");

  // -------- Mapping API fields → components --------

  // Summary text
  const summaryText =
    action.summary ??
    "This guidance will help you make this task feel more manageable and less overwhelming.";

  // Steps: convert string[] from API into the { title, description }[]
  // shape that ActionStepsCard expects.
  const stepsForUI =
    Array.isArray(action.steps) && action.steps.length > 0
      ? action.steps.map((step, index) => {
          // Remove leading "1. ", "2. ", etc.
          const withoutNumber = step.replace(/^\d+\.\s*/, "");

          // Split on first ". " to get a rough "title" vs rest
          const [firstSentence, ...rest] = withoutNumber.split(". ");
          const reconstructed =
            rest.length > 0
              ? [firstSentence, ...rest].join(". ")
              : withoutNumber;

          return {
            title: firstSentence || `Step ${index + 1}`,
            description: reconstructed,
          };
        })
      : [
          // Fallback if API didn't provide steps
          {
            title: "Break the task down",
            description:
              "Split this into a few small steps you can complete this week so it feels less overwhelming.",
          },
          {
            title: "Make it concrete",
            description:
              "Write down specific sub-tasks (like emails, forms, or errands) instead of keeping everything in your head.",
          },
        ];

  // Social insights text
  const socialInsightsText =
    action.socialInsights ??
    "Most students said that having a clear written checklist helped them feel less anxious about their move. Many also shared that they felt more in control when they could see their progress instead of keeping everything as a vague mental to-do list.";

  return (
    <BottomSheet variant="dark">
      {/* Scrollable Content Area */}
      <div
        className="flex-1 overflow-y-auto"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          padding: "0 16px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            paddingBottom: "120px",
          }}
        >
          {/* Header */}
          <ActionDetailHeader
            title={action.title ?? "Untitled action"}
            dueDate={dueDate}
            time={time}
            timeEstimate={action.timeEstimate ?? "Within a week"}
            checkboxStatus={checkboxStatus}
            onCheckboxChange={onCheckboxToggle}
            onDueDateChange={setDueDate}
            onTimeChange={setTime}
            onClose={onClose}
          />

          {/* Summary */}
          <ActionDetailSummary summary={summaryText} />

          {/* Steps */}
          <ActionStepsCard steps={stepsForUI} />

          {/* Social Insights */}
          <ActionSocialInsightsCard summary={socialInsightsText} />
        </div>
      </div>
    </BottomSheet>
  );
}