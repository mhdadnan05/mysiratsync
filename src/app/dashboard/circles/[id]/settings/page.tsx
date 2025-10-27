import { AiSuggestions } from "@/components/circles/ai-suggestions";
import { Button } from "@/components/ui/button";
import { circles } from "@/lib/placeholder-data";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

type CircleSettingsPageProps = {
    params: { id: string };
};

export default function CircleSettingsPage({ params }: CircleSettingsPageProps) {
    const circle = circles.find(c => c.id === params.id);

    if (!circle) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div className="mb-4">
                <Button variant="ghost" asChild>
                    <Link href={`/dashboard/circles/${params.id}`} className="flex items-center gap-2">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Circle
                    </Link>
                </Button>
            </div>
             <div className="space-y-2">
                <h1 className="text-3xl font-bold font-headline">
                    Settings for <span className="text-primary">{circle.name}</span>
                </h1>
                <p className="text-muted-foreground">Manage your circle settings and get AI-powered help.</p>
            </div>
            <AiSuggestions circleId={params.id} />
             {/* Other settings cards can go here */}
        </div>
    );
}
