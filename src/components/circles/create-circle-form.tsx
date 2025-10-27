"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useRouter } from "next/navigation";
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

const formSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters.").max(50),
  description: z.string().max(200).optional(),
  type: z.enum(["public", "private", "family"], {
    required_error: "You need to select a circle type.",
  }),
})

export function CreateCircleForm() {
  const router = useRouter();
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      type: "private",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real application, you would send this data to your backend.
    console.log("Creating circle:", values)
    
    // For now, we'll just simulate a successful creation.
    toast({
      title: "Circle Created!",
      description: `Your new circle "${values.name}" has been created successfully.`,
    });

    // Redirect to the circles page after creation.
    router.push("/dashboard/circles");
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
