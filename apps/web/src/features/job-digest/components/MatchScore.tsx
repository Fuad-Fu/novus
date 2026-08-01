interface MatchScoreProps {
    score: number;

    size?: "sm" | "md" | "lg";
}

function getColor(score: number) {
    if (score >= 85) {
        return "#1f6f5c";
    }

    if (score >= 70) {
        return "#b8863b";
    }

    return "#a7a9b2";
}

const sizes = {
    sm: {
        outer: 44,
        inner: 34,
        text: "text-[11px]",
    },
    md: {
        outer: 52,
        inner: 40,
        text: "text-xs",
    },
    lg: {
        outer: 68,
        inner: 54,
        text: "text-sm",
    },
};

export function MatchScore({
    score,
    size = "md",
}: MatchScoreProps) {
    const color = getColor(score);

    const current = sizes[size];

    return (
        <div
            className="relative flex shrink-0 items-center justify-center rounded-full"
            style={{
                width: current.outer,
                height: current.outer,
                background: `conic-gradient(${color} ${score * 3.6}deg, rgb(239 239 236) 0deg)`,
            }}
        >
            <div
                className={`flex items-center justify-center rounded-full bg-background font-mono font-bold ${current.text}`}
                style={{
                    width: current.inner,
                    height: current.inner,
                }}
            >
                {score}%
            </div>
        </div>
    );
}