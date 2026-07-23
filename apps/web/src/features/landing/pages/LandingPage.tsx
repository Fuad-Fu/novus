import {
    Navbar,
    Hero,
    ValueProposition,
    Features,
    HowItWorks,
    ProductPreview,
    FinalCTA,
    Footer,
} from "../components";


export function LandingPage() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />
                <ValueProposition />
                <Features />
                <HowItWorks />
                <ProductPreview />
                <FinalCTA />
            </main>

            <Footer />
        </>
    );
}