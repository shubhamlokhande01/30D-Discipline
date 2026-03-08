interface ProgressSectionProps {
  daysCompleted: number;
  percentage: number;
  completed: number;
  totalPossible: number;
}

const ProgressSection = ({ daysCompleted, percentage, completed, totalPossible }: ProgressSectionProps) => {
  return (
    <section className="px-4 max-w-2xl mx-auto">
      <h2 className="font-display font-bold text-xl md:text-2xl mb-6 flex items-center gap-3">
        <span className="w-8 h-0.5 bg-primary inline-block" />
        Progress
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="Days In" value={`${daysCompleted}/30`} />
        <StatCard label="Completion" value={`${percentage}%`} highlight />
        <StatCard label="Tasks Done" value={`${completed}/${totalPossible}`} />
      </div>
      <div className="bg-secondary rounded-full h-4 overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-700 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-center text-muted-foreground text-sm mt-2 font-mono">
        {percentage}% overall completion
      </p>
    </section>
  );
};

function StatCard({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 text-center">
      <p className="text-muted-foreground text-xs font-mono uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-2xl font-display font-black ${highlight ? "text-primary" : "text-foreground"}`}>
        {value}
      </p>
    </div>
  );
}

export default ProgressSection;
