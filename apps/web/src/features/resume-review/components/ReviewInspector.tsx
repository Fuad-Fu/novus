import { ReviewFindingsPanel } from "./ReviewFindingsPanel";
import { ReviewRecommendations } from "./ReviewRecommendations";
import { ReviewScoreSummary } from "./ReviewScoreSummary";

export function ReviewInspector() {
    return (
        <aside className="space-y-5">
            <ReviewScoreSummary/>

            <ReviewFindingsPanel />

            <ReviewRecommendations />
        </aside>
    );
}