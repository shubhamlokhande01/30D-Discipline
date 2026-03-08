import SignInButton from "@/components/SignInButton";

interface HeroHeaderProps {
  currentDay: number;
  planName: string;
}

const HeroHeader = ({ currentDay, planName }: HeroHeaderProps) => {
  return (
    <header className="text-center py-12 md:py-16 px-4 relative">
      <div className="absolute top-4 right-4">
        <SignInButton />
      </div>
      <div className="inline-block px-4 py-1.5 rounded-full bg-secondary border border-border mb-6">
        <span className="font-mono text-sm text-primary font-semibold tracking-wider">
          DAY {currentDay} / 30
        </span>
      </div>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black tracking-tight mb-4">
        {planName ? (
          <span className="text-primary">{planName}</span>
        ) : (
          <>
            30-Day Discipline
            <br />
            <span className="text-primary">System</span>
          </>
        )}
      </h1>
      <p className="font-mono text-muted-foreground text-sm md:text-base tracking-widest uppercase">
        30 days · Stay consistent · Build habits
      </p>
    </header>
  );
};

export default HeroHeader;
