
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Circle, CircleMember, CircleMessage } from "@/lib/types";
import { circleMembers, circleMessages } from "@/lib/placeholder-data";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MessageCircle, Settings, Share2, Users, Crown, Shield } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { formatDistanceToNow } from "date-fns";
import { useCircles } from "@/context/circles-context";
import { Users as UsersIcon } from "lucide-react";

export default function CirclePage() {
  const params = useParams();
  const { circles } = useCircles();
  const id = params.id as string;

  const circle = circles.find(c => c.id === id) as Circle;
  // Fallback to an empty array if members or messages don't exist for the new circle
  const members = circleMembers[id] as CircleMember[] || [];
  const messages = circleMessages[id] as CircleMessage[] || [];

  if (!circle) {
    notFound();
  }
  
  const roleIcons: Record<CircleMember['role'], React.ReactNode> = {
    admin: <Crown className="h-4 w-4 text-amber-500" />,
    'co-owner': <Shield className="h-4 w-4 text-sky-500" />,
    member: null
  }

  return (
    <div className="space-y-6">
       <div className="mb-4">
            <Button variant="ghost" asChild>
                <Link href="/dashboard/circles" className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Circles
                </Link>
            </Button>
        </div>
      <Card>
        <div className="relative h-48 w-full">
          <Image src={circle.imageUrl} alt={circle.name} layout="fill" objectFit="cover" className="rounded-t-lg" data-ai-hint={circle.imageHint} />
        </div>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="font-headline text-3xl">{circle.name}</CardTitle>
              <CardDescription>{circle.description}</CardDescription>
            </div>
            <div className="flex gap-2">
                <Button variant="outline" size="icon">
                    <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" asChild>
                    <Link href={`/dashboard/circles/${circle.id}/settings`}>
                        <Settings className="h-4 w-4" />
                    </Link>
                </Button>
            </div>
          </div>
        </CardHeader>
      </Card>
      
      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="messages">Messages</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
           <Card>
              <CardHeader>
                <CardTitle className="font-headline">Circle Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Overview content will go here: charts for group prayer completion, milestones, etc.</p>
              </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="members">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Members ({members.length})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                {members.length > 0 ? members.map(member => (
                    <div key={member.userId} className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={member.avatarUrl} data-ai-hint={member.imageHint} />
                            <AvatarFallback>{member.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="font-medium flex items-center gap-2">{member.name} {roleIcons[member.role]}</p>
                            <p className="text-sm text-muted-foreground">Streak: {member.streak} days</p>
                        </div>
                        <Button variant="ghost" size="sm">View</Button>
                    </div>
                )) : (
                  <div className="text-center text-muted-foreground p-8">
                    <UsersIcon className="mx-auto h-12 w-12" />
                    <h3 className="mt-4 text-lg font-semibold">No Members Yet</h3>
                    <p className="mt-2 text-sm">Invite people to join your circle!</p>
                  </div>
                )}
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="messages" className="flex flex-col h-[600px]">
            <Card className="flex-1 flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><MessageCircle className="h-6 w-6"/> Group Feed</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto space-y-6">
                {messages.length > 0 ? messages.map(message => (
                  <div key={message.id} className="flex items-start gap-3">
                    <Avatar>
                      <AvatarImage src={message.avatarUrl} data-ai-hint={message.imageHint} />
                      <AvatarFallback>{message.userName.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2">
                        <p className="font-semibold">{message.userName}</p>
                        <p className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}</p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg mt-1">
                        <p>{message.message}</p>
                      </div>
                       <div className="flex gap-2 mt-2">
                         {Object.entries(message.reactions).map(([emoji, count]) => (
                            <Badge key={emoji} variant="secondary" className="px-2 py-1">{emoji} {count}</Badge>
                         ))}
                       </div>
                    </div>
                  </div>
                )) : <p className="text-muted-foreground text-center">No messages yet. Start the conversation!</p>}
              </CardContent>
              <CardContent className="p-4 border-t">
                 <div className="relative">
                    <Input placeholder="Type a message..." className="pr-12"/>
                    <Button size="icon" className="absolute top-1/2 right-1 -translate-y-1/2 h-8 w-8">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" /></svg>
                    </Button>
                </div>
              </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
