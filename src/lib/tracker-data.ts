// Default task suggestions shown on the setup screen
export const DEFAULT_TASKS = [
  "Wake Up Early",
  "Exercise",
  "Morning Deep Work",
  "Learning / Study",
  "Evening Work",
  "Reading",
  "Sleep on Time",
] as const;

export const SCHEDULE = [
  { time: "4:30 – 5:30", task: "Exercise & Jogging", icon: "🏃" },
  { time: "5:30 – 7:45", task: "Morning Coding (Deep Work)", icon: "💻" },
  { time: "7:45 – 8:30", task: "Breakfast & Get Ready", icon: "🍳" },
  { time: "8:30 – 9:30", task: "Travel to College", icon: "🚌" },
  { time: "9:30 – 4:30", task: "College", icon: "🎓" },
  { time: "4:30 – 5:30", task: "Travel Back Home", icon: "🏠" },
  { time: "5:30 – 6:00", task: "Rest / Decompression", icon: "😌" },
  { time: "6:00 – 7:45", task: "Evening Coding (Light Work)", icon: "⌨️" },
  { time: "8:00 – 9:00", task: "Dinner & Refresh", icon: "🍽️" },
  { time: "9:00 – 9:45", task: "Reading", icon: "📚" },
  { time: "10:00", task: "Sleep", icon: "😴" },
] as const;

export const TOTAL_DAYS = 30;

export interface TrackerState {
  tasks: string[];           // user-defined task list
  planName: string;          // e.g. "My 30-Day Fitness Challenge"
  checks: Record<string, boolean>; // key: `${task}-${day}`
  notes: Record<number, string>;   // key: day number
  startDate: string;               // ISO date string
}

const STORAGE_KEY = "discipline-tracker-v1";

export function loadState(): TrackerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // backward-compat: old saves may not have tasks/planName
      return {
        tasks: parsed.tasks ?? [],
        planName: parsed.planName ?? "",
        checks: parsed.checks ?? {},
        notes: parsed.notes ?? {},
        startDate: parsed.startDate ?? new Date().toISOString().split("T")[0],
      };
    }
  } catch { }
  return {
    tasks: [],
    planName: "",
    checks: {},
    notes: {},
    startDate: new Date().toISOString().split("T")[0],
  };
}

export function saveState(state: TrackerState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getCheckKey(task: string, day: number): string {
  return `${task}-${day}`;
}

export function getCurrentDay(startDate: string): number {
  const start = new Date(startDate);
  const now = new Date();
  const diff = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.min(Math.max(diff + 1, 1), TOTAL_DAYS);
}

export function getCompletionStats(checks: Record<string, boolean>, day: number, tasks: string[]) {
  const totalPossible = tasks.length * day;
  let completed = 0;
  for (let d = 1; d <= day; d++) {
    for (const task of tasks) {
      if (checks[getCheckKey(task, d)]) completed++;
    }
  }
  return {
    completed,
    totalPossible,
    percentage: totalPossible > 0 ? Math.round((completed / totalPossible) * 100) : 0,
    daysCompleted: day,
  };
}

export function getDayCompletion(checks: Record<string, boolean>, day: number, tasks: string[]) {
  let completed = 0;
  for (const task of tasks) {
    if (checks[getCheckKey(task, day)]) completed++;
  }
  return {
    completed,
    total: tasks.length,
    percentage: tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0,
  };
}
