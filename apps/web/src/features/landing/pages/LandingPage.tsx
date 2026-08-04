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
import { useTheme } from "@/hooks/useTheme";
import { useEffect } from "react";
import { useLocation } from "react-router";


export function LandingPage() {

    const { theme, setTheme } = useTheme();
    if (theme !== "dark") setTheme("dark");

    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) return;

        const element = document.querySelector(hash);

        if (element) {
            element.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    }, [hash]);


    return (
        <>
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
        </>
    );
}