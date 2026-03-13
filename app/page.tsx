"use client";

import { useState } from "react";
import TopicInput from "@/components/TopicInput";
import ExplanationCard from "@/components/ExplanationCard";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [submittedTopic, setSubmittedTopic] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!topic.trim()) {
      setError("Please enter a topic to continue.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setExplanation("");
    setSubmittedTopic(topic.trim());

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim() }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Something went wrong. Please try again.");
      else setExplanation(data.explanation);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-x-hidden">

      <div style={{
        position: "fixed", top: -80, left: -80, width: 320, height: 320,
        borderRadius: "50%", background: "rgba(100,90,200,0.18)",
        filter: "blur(60px)", pointerEvents: "none", zIndex: 0,
      }} />
      <div style={{
        position: "fixed", bottom: -60, right: -60, width: 280, height: 280,
        borderRadius: "50%", background: "rgba(80,70,180,0.15)",
        filter: "blur(50px)", pointerEvents: "none", zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="max-w-xl mx-auto px-5 pt-10">
          <div className="neo-card px-7 py-6 fade-up">

            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center syne font-bold text-lg"
                  style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff" }}>
                  K
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.45)" }}>KALNET AI</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.28)" }}>Study Assistant</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {["home","grid","settings","user"].map((name) => (
                  <div key={name} className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.15)" }}>
                    <svg width="14" height="14" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth={1.8} viewBox="0 0 24 24">
                      {name === "home" && <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />}
                      {name === "grid" && <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>}
                      {name === "settings" && <><circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></>}
                      {name === "user" && <><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></>}
                    </svg>
                  </div>
                ))}
              </div>
            </div>

            <h1 className="syne font-extrabold leading-tight mb-2" style={{ fontSize: "clamp(28px,6vw,38px)", color: "#fff" }}>
              Study Topic<br />
              <span style={{ color: "rgba(210,200,255,0.9)" }}>Explainer</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.52)", fontSize: 14, lineHeight: 1.65, marginBottom: 20 }}>
              Enter any topic and get a clear, student-friendly AI explanation — instantly.
            </p>

            <div style={{ height: 1, background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)", marginBottom: 20 }} />

            <TopicInput topic={topic} onTopicChange={setTopic} onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
        </div>

        <div className="max-w-xl mx-auto px-5 pb-16">
          <ExplanationCard topic={submittedTopic} explanation={explanation} isLoading={isLoading} error={error} />
        </div>

        <div className="text-center pb-8">
          <p className="text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.22)" }}>
            KALNET AI · Built with Next.js &amp; Gemini
          </p>
        </div>
      </div>
    </main>
  );
}
