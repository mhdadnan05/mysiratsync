
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlusCircle, Users, Lock, Heart, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { users } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { Circle } from "@/lib/types";
import { useSearchParams } from "next/navigation";
import { useCircles } from "@/context/circles-context";
import { Suspense } from "react";

const circleIcons = {
  public: <Users className="h-4 w-4" />,
  private: <Lock className="h-4 w-4" />,
  family: <Heart className="h-4 w-4" />,
};

function CirclesPageContent() {
  const searchParams = useSearchParams();
  const { circles } = useCircles();

  const isFamilyPage = searchParams.get('family') === 'true';

  const displayedCircles: Circle[] = isFamilyPage
    ? circles.filter(circle => circle.type === 'family')
    : circles.filter(c => c.type !== 'family');

  const createCircleLink = isFamilyPage ? "/dashboard/circles/create?family=true" : "/dashboard/circles/create";

  return (
    <div className="space-y-8">
       {isFamilyPage && (
        <div className="mb-4">
            <Button variant="ghost" asChild>
                <Link href="/dashboard" className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Dashboard
                </Link>
            </Button>
        </div>
      )}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">{isFamilyPage ? "Family Circles" : "Your Circles"}</h1>
          <p className="text-muted-foreground">
            {isFamilyPage ? "Manage your family prayer groups." : "Manage your prayer groups or create a new one."}
          </p>
        </div>
        <Button asChild>
          <Link href={createCircleLink}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Circle
          </Link>
        </Button>
      </div>

      {displayedCircles.length === 0 ? (
        <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
                <div className="mx-auto h-12 w-12 mb-4 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                  {isFamilyPage ? <Heart /> : <Users />}
                </div>
                <h3 className="text-xl font-headline font-semibold">No {isFamilyPage ? "Family" : ""} Circles Yet</h3>
                <p className="mb-4">Create a {isFamilyPage ? "family" : ""} circle to start tracking prayers together.</p>
                <Button asChild>
                    <Link href={createCircleLink}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create {isFamilyPage ? "Family" : ""} Circle
                    </Link>
                </Button>
            </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedCircles.map(circle => (
            <Card key={circle.id} className="flex flex-col">
                <CardHeader className="p-0">
                <div className="relative h-40 w-full">
                    <Image 
                        src={circle.imageUrl} 
                        alt={circle.name} 
                        fill
                        className="object-cover rounded-t-lg"
                        data-ai-hint={circle.imageHint}
                    />
                    <Badge variant="secondary" className="absolute top-2 right-2 capitalize flex items-center gap-1">
                        {circleIcons[circle.type]}
                        {circle.type}
                    </Badge>
                </div>
                </CardHeader>
                <CardContent className="pt-4 flex-grow">
                <h2 className="text-xl font-bold font-headline">{circle.name}</h2>
                <p className="text-sm text-muted-foreground mt-1">{circle.description}</p>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                <div className="flex -space-x-2 overflow-hidden">
                    {circle.members.slice(0, 4).map(memberId => {
                    const user = users.find(u => u.id === memberId);
                    if (!user) return null;
                    return (
                        <Avatar key={user.id} className="inline-block h-8 w-8 rounded-full ring-2 ring-background">
                        <AvatarImage src={user.avatarUrl} data-ai-hint={user.imageHint} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                        </Avatar>
                    )
                    })}
                    {circle.members.length > 4 && (
                        <Avatar className="h-8 w-8 rounded-full ring-2 ring-background bg-muted flex items-center justify-center">
                            <AvatarFallback className="text-xs">+{circle.members.length - 4}</AvatarFallback>
                        </Avatar>
                    )}
                </div>
                <Button asChild variant="secondary" size="sm">
                    <Link href={`/dashboard/circles/${circle.id}`}>
                    View
                    </Link>
                </Button>
                </CardFooter>
            </Card>
            ))}
        </div>
      )}
    </div>
  )
}


function CirclesClientPage() {
    "use client";
    return <CirclesPageContent />;
}

export default function CirclesPage() {
  return (
    <Suspense fallback={<div>Loading circles...</div>}>
      <CirclesClientPage />
    </Suspense>
  )
}
