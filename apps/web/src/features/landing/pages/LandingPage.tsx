import { useEffect } from "react";
import { useLocation } from "react-router";
import {
    Navbar,
    Hero,
    ValueProposition,
    Features,
    PricingPreview,
    HowItWorks,
    FinalCTA,
    Footer,
} from "../components";

export function LandingPage() {
    const { hash } = useLocation();


    useEffect(() => {
        if (!hash) return;


        const targetId = hash.replace("#", "");
        const element = document.getElementById(targetId);

        if (element) {
            element.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    }, [hash]);

    return (
        <div className="dark bg-background text-foreground min-h-screen">
            <Navbar />

            <main>
                <Hero />
                <ValueProposition />
                <Features />
                <HowItWorks />
                <PricingPreview />
                <FinalCTA />
            </main>

            <Footer />
        </div>
    );
}