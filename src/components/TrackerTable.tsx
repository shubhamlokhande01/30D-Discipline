import { TOTAL_DAYS, getCheckKey } from "@/lib/tracker-data";
import { Check } from "lucide-react";

interface TrackerTableProps {
  tasks: string[];
  checks: Record<string, boolean>;
  currentDay: number;
  onToggle: (task: string, day: number) => void;
}

const TrackerTable = ({ tasks, checks, currentDay, onToggle }: TrackerTableProps) => {
  return (
    <section className="px-4">
      <h2 className="font-display font-bold text-xl md:text-2xl mb-6 flex items-center gap-3 max-w-7xl mx-auto">
        <span className="w-8 h-0.5 bg-primary inline-block" />
        30-Day Tracker
      </h2>
      <div className="max-w-7xl mx-auto overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full border-collapse min-w-[900px]">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 bg-card text-left px-4 py-3 font-mono text-xs uppercase text-muted-foreground tracking-wider border-b border-border">
                Task
              </th>
              {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map((day) => (
                <th
                  key={day}
                  className={`px-1 py-3 text-center font-mono text-xs border-b border-border min-w-[36px] ${day === currentDay
                      ? "text-current-day font-bold"
                      : "text-muted-foreground"
                    }`}
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task} className="hover:bg-secondary/30 transition-colors">
                <td className="sticky left-0 z-10 bg-card px-4 py-2.5 font-medium text-sm border-b border-border whitespace-nowrap">
                  {task}
                </td>
                {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map((day) => {
                  const key = getCheckKey(task, day);
                  const checked = !!checks[key];
                  const isCurrent = day === currentDay;
                  return (
                    <td
                      key={day}
                      className={`border-b border-border text-center p-0.5 ${isCurrent ? "bg-current-day/5" : ""
                        }`}
                    >
                      <button
                        onClick={() => onToggle(task, day)}
                        className={`w-7 h-7 rounded-md flex items-center justify-center transition-all mx-auto ${checked
                            ? "bg-primary text-primary-foreground animate-check-pop"
                            : "bg-incomplete hover:bg-muted-foreground/20"
                          } ${isCurrent && !checked ? "ring-1 ring-current-day/40" : ""}`}
                        aria-label={`${task} Day ${day}`}
                      >
                        {checked && <Check className="w-4 h-4" strokeWidth={3} />}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default TrackerTable;

