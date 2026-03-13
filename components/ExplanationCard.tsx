"use client";

interface ExplanationCardProps {
  topic: string;
  explanation: string;
  isLoading: boolean;
  error: string | null;
}

function LoadingSkeleton() {
  return (
    <div className="space-y-3">
      {/* Bouncing dots */}
      <div className="flex items-center gap-2 mb-5">
        {[0, 150, 300].map((delay) => (
          <div
            key={delay}
            className="w-2 h-2 rounded-full"
            style={{
              background: "rgba(255,255,255,0.6)",
              animation: `bounce-dot 1.2s ease-in-out ${delay}ms infinite`,
            }}
          />
        ))}
        <span className="text-sm ml-2" style={{ color: "rgba(255,255,255,0.5)" }}>
          Generating explanation…
        </span>
      </div>
      {/* Shimmer lines */}
      {[100, 85, 100, 70, 90, 60].map((w, i) => (
        <div key={i} className="shimmer-bar" style={{ height: 14, width: `${w}%` }} />
      ))}
    </div>
  );
}

export default function ExplanationCard({
  topic,
  explanation,
  isLoading,
  error,
}: ExplanationCardProps) {
  if (!isLoading && !explanation && !error) return null;

  return (
    <div className="neo-card-dark mt-8 fade-up overflow-hidden">
      {/* Header strip */}
      {(isLoading || topic) && (
        <div
          className="flex items-center justify-between px-7 py-4"
          style={{
            borderBottom: "1px solid rgba(255,255,255,0.10)",
            background: "rgba(40,38,90,0.5)",
          }}
        >
          <div className="flex items-center gap-3">
            {/* Icon circle */}
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth={2}>
                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
              </svg>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)" }}>Topic</p>
              <p className="font-semibold text-white text-base syne leading-tight">{topic || "…"}</p>
            </div>
          </div>

          {!isLoading && explanation && (
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{
                background: "rgba(100,220,150,0.15)",
                border: "1px solid rgba(100,220,150,0.3)",
                color: "rgba(140,240,170,0.9)",
              }}
            >
              ✓ Ready
            </span>
          )}
        </div>
      )}

      {/* Body */}
      <div className="px-7 py-6">
        {error ? (
          <div
            className="flex items-start gap-3 p-4 rounded-2xl"
            style={{
              background: "rgba(220,80,80,0.15)",
              border: "1px solid rgba(220,80,80,0.25)",
            }}
          >
            <span style={{ color: "rgba(255,140,140,0.9)", fontSize: 18 }}>!</span>
            <p style={{ color: "rgba(255,180,180,0.95)", fontSize: 14, fontWeight: 500 }}>{error}</p>
          </div>
        ) : isLoading ? (
          <LoadingSkeleton />
        ) : (
          <div className="space-y-4">
            {explanation.split("\n").filter(Boolean).map((para, i) => (
              <p
                key={i}
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 15,
                  lineHeight: 1.8,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                {para}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {!isLoading && explanation && (
        <div
          className="px-7 py-3 flex items-center gap-2"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(40,38,90,0.4)",
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "rgba(180,160,255,0.8)" }} />
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            Powered by Gemini AI · KALNET Study Assistant
          </p>
        </div>
      )}
    </div>
  );
}
