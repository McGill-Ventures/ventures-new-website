// components/ui.tsx
"use client";

import { type ReactNode, type CSSProperties } from "react";
import { Starfield } from "@/components/motion";
import { T } from "@/lib/funding/theme";

/* ---------- Page shell: dark canvas, glows and stars ---------- */

export function Shell({ children }: { children: ReactNode }) {
  return (
    // Pulled up under the transparent header, so `-mt-20` tracks its height.
    <main className="relative -mt-20 min-h-svh overflow-clip bg-black font-body text-white">
      <div aria-hidden className="animate-orb pointer-events-none absolute -top-48 -left-48 size-[36rem] rounded-full bg-purple-700/80 blur-3xl" />
      <div aria-hidden className="animate-orb pointer-events-none absolute -right-24 -bottom-40 size-[32rem] rounded-full bg-purple-600/45 blur-3xl [animation-delay:-8s]" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-lvh">
          <Starfield className="[mask-image:linear-gradient(to_bottom,#000_60%,transparent)]" />
        </div>
      </div>
      <div className="relative mx-auto max-w-4xl px-5 pt-32 pb-24 md:pt-36">{children}</div>
    </main>
  );
}

/* ---------- Card ---------- */

export function Card({
  children,
  padding = 40,
}: {
  children: ReactNode;
  padding?: number;
}) {
  return (
    <section
      style={{
        background: T.surface,
        borderRadius: T.radiusCard,
        boxShadow: T.shadow,
        padding,
      }}
    >
      {children}
    </section>
  );
}

/* ---------- Brand line ---------- */

export function Brand({ href = "/growth-studio/funding" }: { href?: string }) {
  return (
    <div className="mb-7 font-heading">
      <a href={href} className="text-xl text-white transition-colors hover:text-purple-200">
        Growth Studio · Funding tool
      </a>
      <p className="mt-1 text-sm text-white/60">
        Powered by{" "}
        <a
          href="https://www.linkedin.com/in/ronardyabellard/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-purple-300 underline underline-offset-4 transition-colors hover:text-white"
        >
          Ronardy Abellard
        </a>{" "}
        from the Growth Studio Team
      </p>
    </div>
  );
}

/* ---------- Progress dashes ---------- */

export function Progress({ step, total }: { step: number; total: number }) {
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          style={{
            width: i === step ? 30 : 22,
            height: 5,
            borderRadius: 999,
            background: i <= step ? T.primary : T.primaryRing,
            transition: "all 160ms ease",
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Question header ---------- */

export function QuestionHead({
  step,
  total,
  label,
  hint,
}: {
  step: number;
  total: number;
  label: string;
  hint?: string;
}) {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 600, color: T.primary }}>
          Question {step + 1} of {total}
        </span>
        <Progress step={step} total={total} />
      </div>

      <h1
        style={{
          fontSize: 32,
          lineHeight: 1.15,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          margin: "18px 0 0",
        }}
      >
        {label}
      </h1>
      {hint && (
        <p style={{ margin: "10px 0 0", fontSize: 16, color: T.muted, maxWidth: 520, lineHeight: 1.5 }}>
          {hint}
        </p>
      )}
    </>
  );
}

/* ---------- Option grid ---------- */

export interface OptionItem {
  value: unknown;
  label: string;
  sub?: string;
  Icon?: React.ElementType;
}

export function OptionGrid({
  options,
  selected,
  onSelect,
}: {
  options: OptionItem[];
  selected: unknown;
  onSelect: (v: unknown) => void;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 14,
        marginTop: 28,
      }}
    >
      {options.map((opt) => {
        const isSel = Array.isArray(selected) ? selected.includes(opt.value) : selected === opt.value;
        const Icon = opt.Icon;
        return (
          <button
            key={String(opt.value)}
            type="button"
            aria-pressed={isSel}
            onClick={() => onSelect(opt.value)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              textAlign: "left",
              padding: "16px 18px",
              borderRadius: T.radiusOption,
              border: `1.5px solid ${isSel ? T.primary : T.line}`,
              background: isSel ? T.primarySoft : T.surface,
              cursor: "pointer",
              transition: "all 130ms ease",
              fontFamily: T.font,
            }}
            onMouseEnter={(e) => {
              if (!isSel) e.currentTarget.style.borderColor = T.primaryRing;
            }}
            onMouseLeave={(e) => {
              if (!isSel) e.currentTarget.style.borderColor = T.line;
            }}
          >
            {Icon && (
              <span
                style={{
                  flexShrink: 0,
                  width: 44,
                  height: 44,
                  borderRadius: 999,
                  background: isSel ? T.primary : T.primarySoft,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={21} strokeWidth={2} color={isSel ? T.onPrimary : T.primary} />
              </span>
            )}
            <span style={{ minWidth: 0 }}>
              <span
                style={{
                  display: "block",
                  fontSize: 15.5,
                  fontWeight: 700,
                  color: T.ink,
                  lineHeight: 1.3,
                }}
              >
                {opt.label}
              </span>
              {opt.sub && (
                <span style={{ display: "block", fontSize: 14.5, color: T.muted, marginTop: 2 }}>
                  {opt.sub}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Footer nav (Back / Next) ---------- */

export function NavRow({
  onBack,
  onNext,
  nextLabel = "Next",
  nextDisabled,
  showBack = true,
}: {
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  showBack?: boolean;
}) {
  return (
    <>
      <hr style={{ border: "none", borderTop: `1px solid ${T.lineSoft}`, margin: "30px 0 22px" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        {showBack ? (
          <button onClick={onBack} style={btnGhost}>
            Back
          </button>
        ) : (
          <span />
        )}
        <button
          onClick={onNext}
          disabled={nextDisabled}
          style={{
            ...btnPrimary,
            opacity: nextDisabled ? 0.45 : 1,
            cursor: nextDisabled ? "not-allowed" : "pointer",
          }}
        >
          {nextLabel} <span style={{ marginLeft: 6 }}>→</span>
        </button>
      </div>
    </>
  );
}

export const btnPrimary: CSSProperties = {
  background: T.primary,
  color: T.onPrimary,
  border: "none",
  borderRadius: T.radiusBtn,
  padding: "13px 30px",
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer",
  fontFamily: T.font,
};

export const btnGhost: CSSProperties = {
  background: "transparent",
  color: T.ink,
  border: `1px solid ${T.line}`,
  borderRadius: T.radiusBtn,
  padding: "12px 30px",
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
  fontFamily: T.font,
};

export const inputStyle: CSSProperties = {
  padding: "13px 15px",
  borderRadius: T.radiusBtn,
  border: `1.5px solid ${T.line}`,
  background: T.surface,
  fontSize: 15,
  fontFamily: T.font,
  color: T.ink,
  colorScheme: "dark",
  width: "100%",
  boxSizing: "border-box",
};

/* ---------- Pills ---------- */

export function Pill({
  label,
  fg,
  bg,
}: {
  label: string;
  fg: string;
  bg: string;
}) {
  return (
    <span
      style={{
        whiteSpace: "nowrap",
        fontSize: 12,
        fontWeight: 700,
        color: fg,
        background: bg,
        borderRadius: 999,
        padding: "5px 12px",
        height: "fit-content",
      }}
    >
      {label}
    </span>
  );
}
