import { useState, useCallback, useEffect, useRef } from "react";
import HeroHeader from "@/components/HeroHeader";
import DailySchedule from "@/components/DailySchedule";
import TrackerTable from "@/components/TrackerTable";
import ProgressSection from "@/components/ProgressSection";
import DailyLog from "@/components/DailyLog";
import SignInButton from "@/components/SignInButton";
import SetupPlan from "@/components/SetupPlan";

import { useAuth } from "@/contexts/AuthContext";
import {
  loadState,
  saveState,
  getCheckKey,
  getCurrentDay,
  getCompletionStats,
  type TrackerState,
} from "@/lib/tracker-data";
import { loadUserState, saveUserState } from "@/lib/firestore-service";

const Index = () => {
  const { user } = useAuth();
  const [state, setState] = useState<TrackerState>(loadState);
  const [loading, setLoading] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // When user signs in, load their data from Firestore
  useEffect(() => {
    if (!user) {
      setState(loadState());
      return;
    }
    setLoading(true);
    loadUserState(user.uid).then((firestoreState) => {
      if (firestoreState) setState(firestoreState);
      setLoading(false);
    });
  }, [user]);

  // Save to localStorage immediately + debounce Firestore save
  useEffect(() => {
    saveState(state);
    if (!user) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      saveUserState(user.uid, state);
    }, 500);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [state, user]);

  const handleToggle = useCallback((task: string, day: number) => {
    setState((prev) => {
      const key = getCheckKey(task, day);
      return { ...prev, checks: { ...prev.checks, [key]: !prev.checks[key] } };
    });
  }, []);

  const handleSaveNote = useCallback((day: number, note: string) => {
    setState((prev) => ({ ...prev, notes: { ...prev.notes, [day]: note } }));
  }, []);

  const handleSetupComplete = useCallback((planName: string, tasks: string[]) => {
    setState((prev) => ({
      ...prev,
      planName,
      tasks,
      // reset checks/notes when a new plan is created
      checks: {},
      notes: {},
      startDate: new Date().toISOString().split("T")[0],
    }));
  }, []);

  const handleResetPlan = useCallback(() => {
    if (confirm("Reset your plan? This will erase all current progress.")) {
      setState((prev) => ({ ...prev, tasks: [], planName: "", checks: {}, notes: {} }));
    }
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <SignInButton />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4 text-muted-foreground font-mono">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Loading your progress…</span>
        </div>
      </div>
    );
  }

  // Show setup if no tasks configured yet
  if (!state.tasks || state.tasks.length === 0) {
    return <SetupPlan onComplete={handleSetupComplete} />;
  }

  const currentDay = getCurrentDay(state.startDate);
  const stats = getCompletionStats(state.checks, currentDay, state.tasks);

  return (
    <div className="min-h-screen bg-background">
      <HeroHeader currentDay={currentDay} planName={state.planName} />
      <div className="space-y-16 pb-20">
        <DailySchedule />
        <TrackerTable
          tasks={state.tasks}
          checks={state.checks}
          currentDay={currentDay}
          onToggle={handleToggle}
        />
        <ProgressSection
          daysCompleted={stats.daysCompleted}
          percentage={stats.percentage}
          completed={stats.completed}
          totalPossible={stats.totalPossible}
        />
        <DailyLog
          currentDay={currentDay}
          notes={state.notes}
          onSaveNote={handleSaveNote}
        />
      </div>
      <footer className="text-center py-8 text-muted-foreground font-mono text-xs border-t border-border space-y-2">
        <p>Stay disciplined. Stay consistent. 💪</p>
        <button
          onClick={handleResetPlan}
          className="text-muted-foreground/50 hover:text-destructive transition-colors text-xs underline underline-offset-2"
        >
          Change / Reset Plan
        </button>
      </footer>
    </div>
  );
};

export default Index;

