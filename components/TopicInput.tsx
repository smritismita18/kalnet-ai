"use client";

interface TopicInputProps {
  topic: string;
  onTopicChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const EXAMPLE_TOPICS = [
  "Newton's Laws",
  "Photosynthesis",
  "Binary Search",
  "World War II",
  "The Water Cycle",
  "DNA & Genetics",
];

export default function TopicInput({
  topic,
  onTopicChange,
  onSubmit,
  isLoading,
}: TopicInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isLoading) onSubmit();
  };

  return (
    <div className="w-full">
      {/* Search-style input */}
      <div className="relative flex items-center">
        <div className="absolute left-5 pointer-events-none" style={{ color: "rgba(255,255,255,0.5)" }}>
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
          </svg>
        </div>
        <input
          type="text"
          value={topic}
          onChange={(e) => onTopicChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter any study topic…"
          disabled={isLoading}
          className="neo-input pl-12 pr-12 py-4 text-base"
        />
        {topic && !isLoading && (
          <button
            onClick={() => onTopicChange("")}
            className="absolute right-5 text-xl leading-none transition-colors"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            ×
          </button>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={onSubmit}
          disabled={isLoading || !topic.trim()}
          className="neo-btn-solid flex-1 py-4 px-6 text-sm"
        >
          {isLoading ? "Generating…" : "Explain Topic"}
        </button>
        <button
          onClick={() => onTopicChange("")}
          disabled={isLoading}
          className="neo-btn py-4 px-6 text-sm"
        >
          Clear
        </button>
      </div>

      {/* Example pills */}
      <div className="mt-6">
        <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.45)" }}>
          Try an example
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_TOPICS.map((ex) => (
            <button key={ex} onClick={() => onTopicChange(ex)} disabled={isLoading} className="neo-pill px-4 py-2">
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
