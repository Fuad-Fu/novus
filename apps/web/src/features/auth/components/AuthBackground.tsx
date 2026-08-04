export const AuthBackground = () => (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background transition-colors duration-300">
        {/* Ambient orbs */}
        <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-[20%] -right-[10%] h-[600px] w-[600px] rounded-full bg-primary/[0.03] blur-3xl dark:bg-primary/[0.05]" />
            <div className="absolute -bottom-[20%] -left-[10%] h-[500px] w-[500px] rounded-full bg-primary/[0.02] blur-3xl dark:bg-primary/[0.04]" />
            <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.015] blur-3xl dark:bg-primary/[0.03]" />
        </div>

        {/* Subtle dot grid */}
        <div
            className="pointer-events-none absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
            style={{
                backgroundImage: `radial-gradient(circle, var(--foreground) 1px, transparent 1px)`,
                backgroundSize: "2rem 2rem",
            }}
        />
    </div>
);