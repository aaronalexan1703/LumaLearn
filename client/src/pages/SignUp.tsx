import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Layout } from "@/components/Layout";
import { LumaCard } from "@/components/LumaCard";
import { ProgressBar } from "@/components/ProgressBar";
import { StepHeader } from "@/components/StepHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import { Loader2 } from "lucide-react";

const signUpSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signInSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type SignUpFormData = z.infer<typeof signUpSchema>;
type SignInFormData = z.infer<typeof signInSchema>;

export default function SignUp() {
  const [, setLocation] = useLocation();
  const { setUser, setStep, setUserId } = useApp();
  const [activeTab, setActiveTab] = useState<"signup" | "signin">("signup");

  const signUpForm = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const signInForm = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const [apiError, setApiError] = useState<string | null>(null);

  // Mutation for signup - calls backend API
  const signUpMutation = useMutation({
    mutationFn: async (data: SignUpFormData) => {
      const response = await apiRequest("POST", "/api/auth/signup", data);
      return response.json();
    },
    onSuccess: (userData) => {
      setUser({ name: userData.name, email: userData.email });
      setUserId(userData.id);
      setStep(3);
      setLocation("/quiz");
    },
    onError: (error: Error) => {
      setApiError(error.message || "Failed to sign up. Please try again.");
    },
  });

  // Mutation for signin - calls backend API
  const signInMutation = useMutation({
    mutationFn: async (data: SignInFormData) => {
      const response = await apiRequest("POST", "/api/auth/signin", data);
      return response.json();
    },
    onSuccess: (userData) => {
      setUser({ name: userData.name, email: userData.email });
      setUserId(userData.id);
      setStep(3);
      setLocation("/quiz");
    },
    onError: (error: Error) => {
      setApiError(error.message || "Invalid credentials. Please try again.");
    },
  });

  const handleSignUp = (data: SignUpFormData) => {
    setApiError(null);
    signUpMutation.mutate(data);
  };

  const handleSignIn = (data: SignInFormData) => {
    setApiError(null);
    signInMutation.mutate(data);
  };

  const isLoading = signUpMutation.isPending || signInMutation.isPending;

  return (
    <Layout>
      <LumaCard>
        {/* Progress bar */}
        <ProgressBar currentStep={2} className="mb-6" />

        {/* Step header */}
        <StepHeader step={2} subtitle="Create your check-in profile." />

        {/* Title */}
        <h1 
          className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 text-center mb-6"
          data-testid="text-title"
        >
          {activeTab === "signup" ? "Sign up to continue." : "Sign in to continue."}
        </h1>

        {/* Tab toggle */}
        <div className="flex rounded-full bg-purple-50 p-1 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab("signup")}
            className={cn(
              "flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all duration-200",
              activeTab === "signup"
                ? "bg-white text-primary shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            )}
            data-testid="button-tab-signup"
          >
            Sign up
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("signin")}
            className={cn(
              "flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all duration-200",
              activeTab === "signin"
                ? "bg-white text-primary shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            )}
            data-testid="button-tab-signin"
          >
            Sign in
          </button>
        </div>

        {/* Sign Up Form */}
        {activeTab === "signup" && (
          <form 
            onSubmit={signUpForm.handleSubmit(handleSignUp)} 
            className="space-y-4 animate-fade-in"
          >
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-700">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Your name"
                className="rounded-xl border-purple-200 focus:border-primary focus:ring-primary"
                {...signUpForm.register("name")}
                data-testid="input-name"
              />
              {signUpForm.formState.errors.name && (
                <p className="text-sm text-red-500" data-testid="error-name">
                  {signUpForm.formState.errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="rounded-xl border-purple-200 focus:border-primary focus:ring-primary"
                {...signUpForm.register("email")}
                data-testid="input-email"
              />
              {signUpForm.formState.errors.email && (
                <p className="text-sm text-red-500" data-testid="error-email">
                  {signUpForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-700">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Create a password"
                className="rounded-xl border-purple-200 focus:border-primary focus:ring-primary"
                {...signUpForm.register("password")}
                data-testid="input-password"
              />
              {signUpForm.formState.errors.password && (
                <p className="text-sm text-red-500" data-testid="error-password">
                  {signUpForm.formState.errors.password.message}
                </p>
              )}
            </div>

            {/* API Error display */}
            {apiError && activeTab === "signup" && (
              <p className="text-sm text-red-500 text-center" data-testid="error-api">
                {apiError}
              </p>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] mt-6"
              data-testid="button-submit-signup"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Please wait...
                </>
              ) : (
                "Continue"
              )}
            </Button>
          </form>
        )}

        {/* Sign In Form */}
        {activeTab === "signin" && (
          <form 
            onSubmit={signInForm.handleSubmit(handleSignIn)} 
            className="space-y-4 animate-fade-in"
          >
            <div className="space-y-2">
              <Label htmlFor="signin-email" className="text-slate-700">Email</Label>
              <Input
                id="signin-email"
                type="email"
                placeholder="you@example.com"
                className="rounded-xl border-purple-200 focus:border-primary focus:ring-primary"
                {...signInForm.register("email")}
                data-testid="input-signin-email"
              />
              {signInForm.formState.errors.email && (
                <p className="text-sm text-red-500" data-testid="error-signin-email">
                  {signInForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="signin-password" className="text-slate-700">Password</Label>
              <Input
                id="signin-password"
                type="password"
                placeholder="Your password"
                className="rounded-xl border-purple-200 focus:border-primary focus:ring-primary"
                {...signInForm.register("password")}
                data-testid="input-signin-password"
              />
              {signInForm.formState.errors.password && (
                <p className="text-sm text-red-500" data-testid="error-signin-password">
                  {signInForm.formState.errors.password.message}
                </p>
              )}
            </div>

            {/* API Error display */}
            {apiError && activeTab === "signin" && (
              <p className="text-sm text-red-500 text-center" data-testid="error-api-signin">
                {apiError}
              </p>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] mt-6"
              data-testid="button-submit-signin"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Please wait...
                </>
              ) : (
                "Continue"
              )}
            </Button>
          </form>
        )}
      </LumaCard>
    </Layout>
  );
}
