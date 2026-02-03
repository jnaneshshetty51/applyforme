"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { Brain, ArrowRight, Loader2, Sparkles } from "lucide-react";
import { submitAnswerAction, completeInterviewAction } from "@/app/actions/interviews";
import { useRouter } from "next/navigation";

interface Question {
    id: string;
    question: string;
    answer: string | null;
    feedback: string | null;
    score: number | null;
}

interface InterviewClientProps {
    interview: any;
    questions: Question[];
    applicationId: string;
}

export function InterviewClient({ interview, questions, applicationId }: InterviewClientProps) {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);
    const [answer, setAnswer] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedback, setFeedback] = useState<{ score: number, feedback: string } | null>(null);

    const currentQuestion = questions[currentStep];

    const handleSubmitAnswer = async () => {
        setIsSubmitting(true);
        try {
            const result = await submitAnswerAction(currentQuestion.id, answer, interview.id, applicationId);
            // Result is from AI evaluation
            setFeedback(result as any);
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleNext = async () => {
        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1);
            setAnswer("");
            setFeedback(null);
        } else {
            setIsSubmitting(true);
            await completeInterviewAction(interview.id, applicationId);
        }
    };

    return (
        <div className="min-h-screen bg-muted/30 p-8 flex items-center justify-center">
            <div className="w-full max-w-3xl flex flex-col gap-6">
                <div className="flex justify-between items-center text-muted-foreground font-bold uppercase tracking-widest text-[10px]">
                    <div className="flex items-center gap-2">
                        <Brain className="w-4 h-4" />
                        Practice Session: {interview.application.job.companyName}
                    </div>
                    <div>Question {currentStep + 1} of {questions.length}</div>
                </div>

                <div className="w-full bg-secondary h-2 rounded-full overflow-hidden shadow-inner">
                    <div
                        className="bg-primary h-full transition-all duration-700"
                        style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                    />
                </div>

                <Card className="p-8 border-none shadow-2xl shadow-primary/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 -mr-16 -mt-16 bg-primary/5 rounded-full blur-3xl" />

                    <div className="relative z-10 flex flex-col gap-8">
                        <div>
                            <h2 className="text-2xl font-black mb-4 leading-tight italic">
                                "{currentQuestion.question}"
                            </h2>
                            <p className="text-muted-foreground font-medium text-sm">Use the STAR method: Situation, Task, Action, Result.</p>
                        </div>

                        {!feedback ? (
                            <div className="space-y-4">
                                <Textarea
                                    className="min-h-[200px] bg-muted/20 border-primary/10 transition-all focus:border-primary/40 focus:ring-primary/10 text-lg p-6 rounded-2xl"
                                    placeholder="Type your answer here..."
                                    value={answer}
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setAnswer(e.target.value)}
                                />
                                <Button
                                    className="w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/20"
                                    onClick={handleSubmitAnswer}
                                    disabled={!answer || isSubmitting}
                                >
                                    {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : "Submit Answer"}
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="p-6 bg-emerald-500/10 border-2 border-emerald-500/20 rounded-3xl">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2 text-emerald-700 font-black">
                                            <Sparkles className="w-5 h-5" />
                                            AI FEEDBACK
                                        </div>
                                        <div className="text-2xl font-black text-emerald-700">{feedback.score}%</div>
                                    </div>
                                    <p className="text-emerald-800 font-medium italic leading-relaxed">
                                        {feedback.feedback}
                                    </p>
                                </div>
                                <Button
                                    className="w-full h-14 rounded-2xl text-lg font-black bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-600/20"
                                    onClick={handleNext}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                                        <>
                                            {currentStep === questions.length - 1 ? "Finish Interview" : "Next Question"}
                                            <ArrowRight className="w-5 h-5 ml-2" />
                                        </>
                                    )}
                                </Button>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
