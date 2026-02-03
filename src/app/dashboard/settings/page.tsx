import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { User, CreditCard, Shield, Bell, Key } from "lucide-react";
import { ApiTokenSection } from "./ApiTokenSection";

export default async function Settings() {
    const session = await auth();
    const email = session?.user?.email;
    const userId = session?.user?.id; // Assuming userId is available in session.user

    const user = userId ? await prisma.user.findUnique({
        where: { id: userId }
    }) : null;

    if (!user) return null;

    return (
        <DashboardLayout user={{ name: user.name || 'User', credits: user.credits }}>
            <div className="flex flex-col gap-8 max-w-4xl">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
                    <p className="text-muted-foreground mt-1 text-lg">Manage your account and preferences.</p>
                </div>

                <div className="grid gap-8">
                    <Card className="p-0 overflow-hidden border-primary/5 shadow-xl shadow-primary/5">
                        <div className="p-8 border-b border-primary/5 flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <User className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold">Profile Information</h2>
                        </div>
                        <div className="p-8 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input label="Full Name" defaultValue={user?.name || ""} placeholder="Your Name" className="h-11 rounded-xl border-primary/10" />
                                <Input label="Professional Title" placeholder="e.g. Senior Software Engineer" className="h-11 rounded-xl border-primary/10" />
                            </div>
                            <Input label="Email Address" defaultValue={user?.email || ""} disabled className="h-11 rounded-xl bg-muted/30 border-primary/5" icon={<Shield className="w-4 h-4" />} />
                        </div>
                        <div className="px-8 py-5 bg-muted/30 border-t border-primary/5 flex justify-end">
                            <Button className="px-8 font-bold shadow-lg shadow-primary/20">Save Changes</Button>
                        </div>
                    </Card>

                    <Card className="p-0 overflow-hidden border-primary/5 shadow-xl shadow-primary/5 font-medium">
                        <div className="p-8 border-b border-primary/5 flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Key className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold">Extension & API</h2>
                        </div>
                        <div className="p-8">
                            <ApiTokenSection initialToken={user.apiToken} />
                        </div>
                    </Card>

                    <Card className="p-0 overflow-hidden border-primary/5 shadow-xl shadow-primary/5 font-medium">
                        <div className="p-8 border-b border-primary/5 flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <CreditCard className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold">Subscription & Billing</h2>
                        </div>
                        <div className="p-8">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
                                        Current Plan: <span className="text-primary font-black">Pro Member</span>
                                    </h3>
                                    <p className="text-sm text-muted-foreground font-medium italic">Your plan renews on March 1, 2026.</p>
                                </div>
                                <Button variant="outline" className="border-primary/20 text-primary font-bold hover:bg-primary/5 rounded-xl">Manage Billing</Button>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">AI Credit Usage</span>
                                    <span className="font-bold">42 / 50 credits</span>
                                </div>
                                <div className="w-full bg-secondary h-3 rounded-full overflow-hidden shadow-inner border border-primary/5">
                                    <div className="bg-primary h-full w-[84%] relative">
                                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-8 border-rose-500/10 bg-rose-500/[0.02] flex items-center justify-between shadow-xl shadow-rose-500/5">
                        <div className="space-y-1">
                            <h3 className="font-bold text-rose-600 text-lg">Danger Zone</h3>
                            <p className="text-sm text-rose-500/70 font-medium italic">Permanently delete your account and all data.</p>
                        </div>
                        <Button variant="ghost" className="text-rose-600 hover:bg-rose-600 hover:text-white font-bold transition-all px-6 py-2 rounded-xl">Delete Account</Button>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
