import { CreateCircleForm } from "@/components/circles/create-circle-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";

function CreateCircleContent({ searchParams }: { searchParams?: { family?: string } }) {
  const isFamily = searchParams?.family === 'true';
  const backLink = isFamily ? "/dashboard/circles?family=true" : "/dashboard/circles";
  return (
    <div className="max-w-2xl mx-auto">
        <div className="mb-4">
            <Button variant="ghost" asChild>
                <Link href={backLink} className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Circles
                </Link>
            </Button>
        </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Create a New Circle</CardTitle>
          <CardDescription>
            {isFamily ? "Create a new family circle to connect with your loved ones." : "Start a new prayer group to connect and motivate each other."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CreateCircleForm />
        </CardContent>
      </Card>
    </div>
  );
}


export default function CreateCirclePage({ searchParams }: { searchParams?: { family?: string } }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CreateCircleContent searchParams={searchParams} />
    </Suspense>
  )
}
