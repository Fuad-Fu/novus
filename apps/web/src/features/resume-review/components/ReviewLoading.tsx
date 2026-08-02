export function ReviewLoading() {
    return (
        <div className="flex flex-col items-center justify-center text-center py-24">
            <div className="w-[30px] h-[30px] rounded-full border-3 border-muted border-t-primary animate-spin mb-4" />
            <p className="text-[14px] font-bold">Reviewing your resume…</p>
            <p className="text-[13px] text-muted-foreground mt-1">
                Checking structure, impact, and ATS readiness.
            </p>
        </div>
    );
}