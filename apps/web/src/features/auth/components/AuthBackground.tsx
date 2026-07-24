export const AuthBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
    {/* Animated gradient orbs */}
    <div
      className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-400/30 dark:bg-indigo-500/20 blur-[100px] animate-pulse"
      style={{ animationDuration: '8s' }}
    />
    <div
      className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-violet-400/30 dark:bg-violet-500/20 blur-[100px] animate-pulse"
      style={{ animationDuration: '10s', animationDelay: '2s' }}
    />
    <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-blue-400/20 dark:bg-blue-500/10 blur-[120px]" />

    {/* Subtle grid overlay */}
    <div
      className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
      style={{
        backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }}
    />
  </div>
);