"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAiSuggestions } from "@/app/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Bot, Zap, Lightbulb } from "lucide-react";
import { type SuggestAdminActionsOutput } from "@/ai/flows/suggest-admin-actions";
import { Skeleton } from "../ui/skeleton";

type AiSuggestionsProps = {
    circleId: string;
};

export function AiSuggestions({ circleId }: AiSuggestionsProps) {
    const [loading, setLoading] = useState(false);
    const [suggestions, setSuggestions] = useState<SuggestAdminActionsOutput | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGetSuggestions = async () => {
        setLoading(true);
        setError(null);
        setSuggestions(null);
        const result = await getAiSuggestions(circleId);
        if ('error' in result && result.error) {
            setError(result.error);
        } else if ('suggestedActions' in result) {
            setSuggestions(result);
        }
        setLoading(false);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Bot /> AI Assistant
                </CardTitle>
                <CardDescription>
                    Get AI-powered suggestions to improve your circle&apos;s engagement and management.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <Button onClick={handleGetSuggestions} disabled={loading}>
                        {loading ? "Analyzing..." : "Generate Suggestions"}
                        {!loading && <Zap className="ml-2 h-4 w-4" />}
                    </Button>

                    {loading && (
                        <div className="space-y-4 mt-4">
                           <Skeleton className="h-8 w-1/3" />
                           <Skeleton className="h-4 w-full" />
                           <Skeleton className="h-4 w-3/4" />
                           <div className="pt-4 space-y-2">
                                <Skeleton className="h-6 w-1/4" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                           </div>
                        </div>
                    )}

                    {error && (
                        <Alert variant="destructive" className="mt-4">
                            <Terminal className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    {suggestions && (
                        <Alert className="mt-4">
                            <Lightbulb className="h-4 w-4" />
                            <AlertTitle className="font-headline">Here are some suggestions</AlertTitle>
                            <AlertDescription>
                                <ul className="list-disc pl-5 mt-2 space-y-1">
                                    {suggestions.suggestedActions.map((action, index) => (
                                        <li key={index}>{action}</li>
                                    ))}
                                </ul>
                                <p className="mt-4 font-semibold">Rationale:</p>
                                <p>{suggestions.rationale}</p>
                            </AlertDescription>
                        </Alert>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
