
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Heart, Lock, Users } from "lucide-react"
import { Label } from "@/components/ui/label";
import { useCircles } from "@/context/circles-context";
import { useUser } from "@/firebase";

const formSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters.").max(50),
  description: z.string().max(200).optional(),
  type: z.enum(["public", "private", "family"], {
    required_error: "You need to select a circle type.",
  }),
})

export function CreateCircleForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { addCircle } = useCircles();
  const { user } = useUser();
  
  const isFamilyFlow = searchParams.get('family') === 'true';

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      type: isFamilyFlow ? "family" : "private",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
        toast({
            title: "Authentication Error",
            description: "You must be logged in to create a circle.",
            variant: "destructive"
        });
        return;
    }
    const newCircle = {
      id: `circle${Date.now()}`,
      name: values.name,
      description: values.description || '',
      type: values.type,
      admin_id: user.uid,
      members: [user.uid],
      settings: {
        visibility: 'named' as const,
        max_members: 100,
        notifications_enabled: true,
      },
      imageUrl: `https://picsum.photos/seed/${Date.now()}/600/400`,
      imageHint: 'community prayer',
    };
    
    addCircle(newCircle);
    
    toast({
      title: "Circle Created!",
      description: `Your new circle "${values.name}" has been created successfully.`,
    });

    const redirectUrl = values.type === 'family' ? "/dashboard/circles?family=true" : "/dashboard/circles";
    router.push(redirectUrl);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Circle Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Fajr Warriors" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="A short description of your circle's purpose."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Circle Type</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid md:grid-cols-3 gap-4"
                  disabled={isFamilyFlow}
                >
                  <FormItem>
                    <Label className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                        <RadioGroupItem value="public" className="sr-only peer" />
                        <Users className="mb-3 h-6 w-6" />
                        Public
                    </Label>
                    <FormDescription className="text-center mt-2 text-xs">Anyone can join.</FormDescription>
                  </FormItem>
                  <FormItem>
                    <Label className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                        <RadioGroupItem value="private" className="sr-only peer" />
                        <Lock className="mb-3 h-6 w-6" />
                        Private
                    </Label>
                    <FormDescription className="text-center mt-2 text-xs">Join by invite or code.</FormDescription>
                  </FormItem>
                  <FormItem>
                    <Label className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                        <RadioGroupItem value="family" className="sr-only peer" />
                        <Heart className="mb-3 h-6 w-6" />
                        Family
                    </Label>
                    <FormDescription className="text-center mt-2 text-xs">For family members.</FormDescription>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Create Circle</Button>
      </form>
    </Form>
  )
}
