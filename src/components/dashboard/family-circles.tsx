
'use client';

import { useCircles } from '@/context/circles-context';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { users } from '@/lib/placeholder-data';
import { PlusCircle, Heart } from 'lucide-react';
import Image from 'next/image';

export function FamilyCircles() {
  const { circles } = useCircles();
  const familyCircles = circles.filter((c) => c.type === 'family');

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="font-headline">Family Circles</CardTitle>
            <CardDescription>
              An overview of your family prayer groups.
            </CardDescription>
          </div>
          <Button variant="ghost" asChild>
            <Link href="/dashboard/circles?family=true">View All</Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {familyCircles.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <Heart className="mx-auto h-8 w-8 mb-2" />
            <p className="mb-4">You haven&apos;t created a family circle yet.</p>
            <Button asChild>
              <Link href="/dashboard/circles/create?family=true">
                <PlusCircle className="mr-2 h-4 w-4" />
                Create a Family Circle
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {familyCircles.map((circle) => (
              <Link href={`/dashboard/circles/${circle.id}`} key={circle.id} className="block group">
                <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden h-full transition-all group-hover:shadow-md group-hover:-translate-y-1">
                   <div className="relative h-24 w-full">
                     <Image
                        src={circle.imageUrl}
                        alt={circle.name}
                        fill
                        className="object-cover"
                        data-ai-hint={circle.imageHint}
                    />
                   </div>
                  <div className="p-4">
                    <h3 className="font-semibold font-headline">{circle.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {circle.description}
                    </p>
                    <div className="flex -space-x-2 overflow-hidden mt-3">
                      {circle.members.slice(0, 5).map((memberId) => {
                        const user = users.find((u) => u.id === memberId);
                        if (!user) return null;
                        return (
                          <Avatar
                            key={user.id}
                            className="inline-block h-6 w-6 rounded-full ring-2 ring-background"
                          >
                            <AvatarImage
                              src={user.avatarUrl}
                              data-ai-hint={user.imageHint}
                            />
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                          </Avatar>
                        );
                      })}
                      {circle.members.length > 5 && (
                          <Avatar className="h-6 w-6 rounded-full ring-2 ring-background bg-muted flex items-center justify-center">
                              <AvatarFallback className="text-xs">+{circle.members.length - 5}</AvatarFallback>
                          </Avatar>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
