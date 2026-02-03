import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import Link from "next/link";

export default function Pricing() {
    return (
        <PublicLayout>
            <div className="py-24 px-6 max-w-6xl mx-auto text-center">
                <h1 className="text-4xl font-bold mb-6">Simple, Transparent Pricing</h1>
                <p className="text-xl text-muted-foreground mb-16">
                    Start for free, upgrade for automation.
                </p>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <Card className="p-8 text-left border border-border">
                        <h3 className="text-2xl font-bold mb-2">Free Starter</h3>
                        <div className="text-4xl font-bold mb-6">$0<span className="text-base font-normal text-muted-foreground">/mo</span></div>
                        <p className="text-muted-foreground mb-6">Perfect for manual job hunting with superpowers.</p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 5 AI Resume Tailorings / day</li>
                            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Basic Job Tracker</li>
                            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Standard Support</li>
                        </ul>
                        <Link href="/signup">
                            <Button variant="outline" className="w-full">Start Free</Button>
                        </Link>
                    </Card>

                    <Card className="p-8 text-left border-2 border-primary relative shadow-lg">
                        <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-xs font-bold rounded-bl-lg">POPULAR</div>
                        <h3 className="text-2xl font-bold mb-2">Pro Job Seeker</h3>
                        <div className="text-4xl font-bold mb-6">$29<span className="text-base font-normal text-muted-foreground">/mo</span></div>
                        <p className="text-muted-foreground mb-6">For those serious about landing their dream role fast.</p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 50 AI Resume Tailorings / day</li>
                            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Auto-Apply (Queue mode)</li>
                            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Cover Letter Generation</li>
                            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Priority Support</li>
                        </ul>
                        <Link href="/signup">
                            <Button className="w-full">Get Pro</Button>
                        </Link>
                    </Card>
                </div>
            </div>
        </PublicLayout>
    );
}
