import { useState } from "react";

interface DailyLogProps {
  currentDay: number;
  notes: Record<number, string>;
  onSaveNote: (day: number, note: string) => void;
}

const DailyLog = ({ currentDay, notes, onSaveNote }: DailyLogProps) => {
  const [text, setText] = useState(notes[currentDay] || "");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSaveNote(currentDay, text);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <section className="px-4 max-w-2xl mx-auto">
      <h2 className="font-display font-bold text-xl md:text-2xl mb-6 flex items-center gap-3">
        <span className="w-8 h-0.5 bg-primary inline-block" />
        Daily Log — Day {currentDay}
      </h2>
      <div className="bg-card border border-border rounded-xl p-4 md:p-6">
        <label className="block text-sm text-muted-foreground font-mono mb-2">
          What did I build today?
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          placeholder="Describe your progress, wins, and learnings..."
        />
        <div className="flex items-center justify-between mt-4">
          <span
            className={`text-sm font-mono transition-opacity ${
              saved ? "text-primary opacity-100" : "opacity-0"
            }`}
          >
            ✓ Saved
          </span>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-primary text-primary-foreground font-display font-semibold text-sm rounded-lg hover:brightness-110 transition-all active:scale-95"
          >
            Save Entry
          </button>
        </div>
      </div>
    </section>
  );
};

export default DailyLog;
