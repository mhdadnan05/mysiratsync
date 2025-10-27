
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SiratSyncLogo } from "@/components/logo";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";
import { useAuth, FirebaseClientProvider } from "@/firebase";
import { Auth, sendPasswordResetEmail } from "firebase/auth";

function ForgotPasswordForm({ auth }: { auth: Auth }) {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Email Required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }
    
    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast({
          title: "Password Reset Link Sent",
          description: `If an account exists for ${email}, you will receive a password reset link.`,
        });
      })
      .catch((error) => {
        // Firebase often returns a generic error for security reasons if the email doesn't exist.
        // So, we show a generic success message to prevent user enumeration attacks.
        toast({
          title: "Password Reset Link Sent",
          description: `If an account exists for ${email}, you will receive a password reset link.`,
        });
        console.error("Password reset error:", error);
      });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input 
          id="email" 
          type="email" 
          placeholder="m@example.com" 
          required 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <Button type="submit" className="w-full">
        Send Reset Link
      </Button>
    </form>
  );
}

function ForgotPasswordContent() {
  const auth = useAuth();
  const { toast } = useToast();

  if (!auth) {
      toast({
        title: "Error",
        description: "Authentication service is not available. Please try again later.",
        variant: "destructive",
      });
  }

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
          <SiratSyncLogo className="mx-auto h-12 w-auto text-primary" />
          <h1 className="mt-4 text-3xl font-headline font-bold text-gray-900 dark:text-gray-100">
            Forgot Password
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Enter your email to receive a reset link.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Reset Password</CardTitle>
            <CardDescription>We'll email you a link to reset your password.</CardDescription>
          </CardHeader>
          <CardContent>
            {auth ? <ForgotPasswordForm auth={auth} /> : <p>Loading...</p>}
          </CardContent>
        </Card>
        <div className="mt-4 text-center text-sm">
          <Link href="/" className="underline flex items-center justify-center gap-1">
            <ArrowLeft className="h-3 w-3" />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function ForgotPasswordPage() {
    return (
        <FirebaseClientProvider>
            <ForgotPasswordContent />
        </FirebaseClientProvider>
    )
}
