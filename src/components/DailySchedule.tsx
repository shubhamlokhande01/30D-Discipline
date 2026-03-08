import { SCHEDULE } from "@/lib/tracker-data";

const DailySchedule = () => {
  return (
    <section className="px-4 max-w-2xl mx-auto">
      <h2 className="font-display font-bold text-xl md:text-2xl mb-6 flex items-center gap-3">
        <span className="w-8 h-0.5 bg-primary inline-block" />
        Daily Routine
      </h2>
      <div className="space-y-1">
        {SCHEDULE.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-secondary/50 transition-colors group"
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-mono text-sm text-muted-foreground w-28 md:w-36 shrink-0">
              {item.time}
            </span>
            <span className="text-secondary-foreground font-medium group-hover:text-foreground transition-colors">
              {item.task}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DailySchedule;
