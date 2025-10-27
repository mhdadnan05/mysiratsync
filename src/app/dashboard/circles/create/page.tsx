import { CreateCircleForm } from "@/components/circles/create-circle-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function CreateCirclePage() {
  return (
    <div className="max-w-2xl mx-auto">
        <div className="mb-4">
            <Button variant="ghost" asChild>
                <Link href="/dashboard/circles" className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Circles
                </Link>
            </Button>
        </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Create a New Circle</CardTitle>
          <CardDescription>
            Start a new prayer group to connect and motivate each other.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CreateCircleForm />
        </CardContent>
      </Card>
    </div>
  );
}
