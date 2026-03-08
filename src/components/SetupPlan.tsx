import { useState } from "react";
import { DEFAULT_TASKS } from "@/lib/tracker-data";
import { Plus, X, Sparkles, ChevronRight } from "lucide-react";

interface SetupPlanProps {
    onComplete: (planName: string, tasks: string[]) => void;
}

const EMOJI_SUGGESTIONS = ["💪", "🧠", "📚", "🏃", "💻", "🎨", "🎵", "🌿", "✍️", "🧘", "🚀", "⚡"];

export default function SetupPlan({ onComplete }: SetupPlanProps) {
    const [step, setStep] = useState<1 | 2>(1);
    const [planName, setPlanName] = useState("");
    const [planEmoji, setPlanEmoji] = useState("🚀");
    const [tasks, setTasks] = useState<string[]>([...DEFAULT_TASKS]);
    const [newTask, setNewTask] = useState("");

    const addTask = () => {
        const trimmed = newTask.trim();
        if (trimmed && !tasks.includes(trimmed) && tasks.length < 12) {
            setTasks([...tasks, trimmed]);
            setNewTask("");
        }
    };

    const removeTask = (index: number) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    const toggleDefault = (task: string) => {
        if (tasks.includes(task)) {
            setTasks(tasks.filter((t) => t !== task));
        } else {
            setTasks([...tasks, task]);
        }
    };

    const handleFinish = () => {
        if (planName.trim() && tasks.length > 0) {
            onComplete(planName.trim(), tasks);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-lg">
                {/* Progress */}
                <div className="flex items-center gap-3 mb-8">
                    <div className={`flex-1 h-1 rounded-full transition-all ${step >= 1 ? "bg-primary" : "bg-secondary"}`} />
                    <div className={`flex-1 h-1 rounded-full transition-all ${step >= 2 ? "bg-primary" : "bg-secondary"}`} />
                </div>

                {step === 1 && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <Sparkles className="w-5 h-5 text-primary" />
                                <span className="font-mono text-sm text-primary uppercase tracking-widest">Step 1 of 2</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-display font-black tracking-tight mb-2">
                                Name your <span className="text-primary">challenge</span>
                            </h1>
                            <p className="text-muted-foreground font-mono text-sm">
                                Give your 30-day plan a name that inspires you every day.
                            </p>
                        </div>

                        {/* Emoji picker */}
                        <div>
                            <label className="block text-xs font-mono uppercase text-muted-foreground tracking-wider mb-3">
                                Pick an icon
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {EMOJI_SUGGESTIONS.map((e) => (
                                    <button
                                        key={e}
                                        onClick={() => setPlanEmoji(e)}
                                        className={`w-10 h-10 rounded-lg text-xl transition-all ${planEmoji === e
                                                ? "bg-primary/20 ring-2 ring-primary scale-110"
                                                : "bg-secondary hover:bg-secondary/80"
                                            }`}
                                    >
                                        {e}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Plan name input */}
                        <div>
                            <label className="block text-xs font-mono uppercase text-muted-foreground tracking-wider mb-3">
                                Plan name
                            </label>
                            <div className="flex gap-3 items-center bg-card border border-border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                                <span className="text-2xl">{planEmoji}</span>
                                <input
                                    value={planName}
                                    onChange={(e) => setPlanName(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && planName.trim() && setStep(2)}
                                    placeholder="e.g. My 30-Day Coding Sprint"
                                    className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground font-display font-semibold text-lg focus:outline-none"
                                    autoFocus
                                />
                            </div>
                        </div>

                        <button
                            onClick={() => planName.trim() && setStep(2)}
                            disabled={!planName.trim()}
                            className="w-full py-3.5 bg-primary text-primary-foreground font-display font-bold text-sm rounded-xl hover:brightness-110 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            Continue <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <Sparkles className="w-5 h-5 text-primary" />
                                <span className="font-mono text-sm text-primary uppercase tracking-widest">Step 2 of 2</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-display font-black tracking-tight mb-2">
                                Choose your <span className="text-primary">daily tasks</span>
                            </h1>
                            <p className="text-muted-foreground font-mono text-sm">
                                Select from suggestions or add your own. Up to 12 tasks.
                            </p>
                        </div>

                        {/* Suggestion chips */}
                        <div>
                            <label className="block text-xs font-mono uppercase text-muted-foreground tracking-wider mb-3">
                                Quick suggestions
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {DEFAULT_TASKS.map((task) => {
                                    const active = tasks.includes(task);
                                    return (
                                        <button
                                            key={task}
                                            onClick={() => toggleDefault(task)}
                                            className={`px-3 py-1.5 rounded-lg text-sm font-mono transition-all ${active
                                                    ? "bg-primary text-primary-foreground"
                                                    : "bg-secondary text-muted-foreground hover:text-foreground"
                                                }`}
                                        >
                                            {active ? "✓ " : "+ "}{task}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Current task list */}
                        <div>
                            <label className="block text-xs font-mono uppercase text-muted-foreground tracking-wider mb-3">
                                Your tasks ({tasks.length}/12)
                            </label>
                            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                                {tasks.map((task, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center gap-3 bg-card border border-border rounded-lg px-4 py-2.5 group"
                                    >
                                        <span className="text-primary font-mono text-xs w-5 text-center">{i + 1}</span>
                                        <span className="flex-1 text-sm font-medium">{task}</span>
                                        <button
                                            onClick={() => removeTask(i)}
                                            className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                {tasks.length === 0 && (
                                    <p className="text-center text-muted-foreground font-mono text-sm py-4">
                                        No tasks yet — add some above!
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Custom task input */}
                        {tasks.length < 12 && (
                            <div className="flex gap-2">
                                <div className="flex-1 flex items-center bg-card border border-border rounded-xl px-4 py-2.5 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                                    <input
                                        value={newTask}
                                        onChange={(e) => setNewTask(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && addTask()}
                                        placeholder="Add a custom task..."
                                        className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground font-mono text-sm focus:outline-none"
                                    />
                                </div>
                                <button
                                    onClick={addTask}
                                    disabled={!newTask.trim()}
                                    className="w-10 h-10 bg-primary text-primary-foreground rounded-xl hover:brightness-110 transition-all active:scale-95 disabled:opacity-40 flex items-center justify-center"
                                >
                                    <Plus className="w-5 h-5" />
                                </button>
                            </div>
                        )}

                        <div className="flex gap-3">
                            <button
                                onClick={() => setStep(1)}
                                className="px-5 py-3 bg-secondary text-secondary-foreground font-display font-semibold text-sm rounded-xl hover:bg-secondary/80 transition-all"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleFinish}
                                disabled={tasks.length === 0}
                                className="flex-1 py-3 bg-primary text-primary-foreground font-display font-bold text-sm rounded-xl hover:brightness-110 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {planEmoji} Start {planName} →
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
