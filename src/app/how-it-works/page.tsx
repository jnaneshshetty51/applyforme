import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function HowItWorks() {
    return (
        <PublicLayout>
            <div className="py-24 px-6 max-w-4xl mx-auto text-center">
                <h1 className="text-4xl font-bold mb-6">How ApplyForMe Works</h1>
                <p className="text-xl text-muted-foreground mb-12">
                    We combine smart resume parsing with AI customization to get you more interviews.
                </p>

                <div className="space-y-16 text-left">
                    <div className="flex gap-6">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">1</div>
                        <div>
                            <h3 className="text-2xl font-semibold mb-2">Upload Your Master Resume</h3>
                            <p className="text-muted-foreground">Upload your most complete CV. We parse it into a structured data profile (JSON), not just text. This is your &quot;source of truth&quot;.</p>
                        </div>
                    </div>

                    <div className="flex gap-6">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">2</div>
                        <div>
                            <h3 className="text-2xl font-semibold mb-2">We Discover & Optimize</h3>
                            <p className="font-semibold text-foreground/80">&quot;Senior React Developer in New York&quot;</p>
                            <p className="text-sm text-emerald-600 font-medium">Found 142 matches</p>
                            <p className="text-muted-foreground">When you find a job (or we find one for you), our AI analyzes the JD and reorders your skills, tweaks bullets, and highlights relevance — creating a unique PDF for &ast;that&ast; specific application.</p>
                        </div>
                    </div>

                    <div className="flex gap-6">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">3</div>
                        <div>
                            <h3 className="text-2xl font-semibold mb-2">Apply with Confidence</h3>
                            <p className="text-muted-foreground">Review the tailored resume and cover letter, then click "Apply". We track everything in your dashboard so you never lose context.</p>
                        </div>
                    </div>
                </div>

                <div className="mt-16">
                    <Link href="/signup">
                        <Button size="lg">Get Started Now</Button>
                    </Link>
                </div>
            </div>
        </PublicLayout>
    );
}
