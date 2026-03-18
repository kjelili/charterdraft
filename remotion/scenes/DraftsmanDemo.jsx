import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

const sectionStyle = {
  border: "1px solid rgba(121, 184, 255, 0.35)",
  borderRadius: 24,
  background: "rgba(10, 18, 31, 0.88)",
  boxShadow: "0 30px 80px rgba(0,0,0,0.35)"
};

const titles = [
  "Project Charter Draftsman",
  "1. Guided Input Workspace",
  "2. Live Charter Generation",
  "3. Export-Ready Outcomes"
];

const subtitles = [
  "Professional project charters in minutes.",
  "Capture scope, risks, governance, and success metrics.",
  "Generate a board-ready charter with focused language.",
  "Export as Markdown and JSON for execution and reporting."
];

export const DraftsmanDemo = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame,
    fps,
    config: { damping: 200, stiffness: 180 }
  });

  const panelSlide = interpolate(frame, [0, 120], [120, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic)
  });

  const stage = Math.min(3, Math.floor(frame / 110));
  const title = titles[stage];
  const subtitle = subtitles[stage];

  const progress = interpolate(frame, [0, 449], [0, 100], {
    extrapolateRight: "clamp"
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily: "Manrope, DM Sans, sans-serif",
        color: "#EAF1FF",
        background:
          "radial-gradient(900px 520px at 0% -10%, rgba(49, 220, 181, 0.28), transparent), radial-gradient(1000px 500px at 100% 0%, rgba(94, 132, 250, 0.24), transparent), #060A14",
        padding: "80px 100px"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <h1 style={{ margin: 0, fontSize: 64, letterSpacing: "-0.03em" }}>{title}</h1>
        <div
          style={{
            border: "1px solid rgba(95, 134, 255, 0.5)",
            borderRadius: 999,
            padding: "12px 22px",
            fontSize: 24,
            color: "#A9BADB"
          }}
        >
          Demo
        </div>
      </div>

      <p style={{ fontSize: 34, color: "#C2D0E7", marginTop: 14 }}>{subtitle}</p>

      <div
        style={{
          ...sectionStyle,
          marginTop: 36,
          transform: `translateY(${panelSlide}px) scale(${0.95 + cardPop * 0.05})`,
          padding: 34,
          display: "grid",
          gridTemplateColumns: "0.95fr 1.05fr",
          gap: 24
        }}
      >
        <div
          style={{
            border: "1px solid rgba(102, 125, 168, 0.45)",
            borderRadius: 18,
            padding: 20
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: 32 }}>Draft Settings</h2>
          <p style={{ color: "#B8C7DE", fontSize: 24, lineHeight: 1.45 }}>
            Business profile: Enterprise
            <br />
            Project name: Multi-Clinic Telehealth Rollout
            <br />
            Timeline: 12 weeks
            <br />
            Completion score: {Math.round(progress)}%
          </p>
        </div>

        <div
          style={{
            border: "1px solid rgba(102, 125, 168, 0.45)",
            borderRadius: 18,
            padding: 20
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: 32 }}>Generated Charter</h2>
          <p style={{ color: "#CCDAEE", fontSize: 23, lineHeight: 1.5 }}>
            # Project Charter: Multi-Clinic Telehealth Rollout
            <br />
            Sponsor: Clinical Director
            <br />
            Objective: Cut referral-to-consult cycle by 35%
            <br />
            Risks: Integration delay, compliance and adoption
            <br />
            Success Metrics: Access, wait time, patient satisfaction
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: 42,
          height: 16,
          borderRadius: 10,
          overflow: "hidden",
          background: "rgba(50, 73, 109, 0.65)"
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "linear-gradient(90deg, #5FF1C6, #6EACFF)"
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
