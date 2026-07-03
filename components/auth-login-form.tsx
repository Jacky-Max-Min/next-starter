"use client";

import { FormEvent, useState } from "react";
import { KeyRound, LogIn } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

type AuthLoginFormProps = {
  className?: string;
  compact?: boolean;
  onSuccess?: () => void;
};

export function AuthLoginForm({ className, compact = false, onSuccess }: AuthLoginFormProps) {
  const { signIn } = useAuth();
  const [username, setUsername] = useState("admin@example.com");
  const [password, setPassword] = useState("password");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await signIn({ username, password });
      toast.success("登录成功");
      onSuccess?.();
    } catch (error) {
      const message = error instanceof Error ? error.message : "登录失败。";
      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className={cn("space-y-4", className)} onSubmit={handleSubmit}>
      <div className="space-y-2">
        <Label htmlFor={compact ? "compact-username" : "username"}>账号</Label>
        <Input
          autoComplete="username"
          id={compact ? "compact-username" : "username"}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="admin@example.com"
          value={username}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={compact ? "compact-password" : "password"}>密码</Label>
        <Input
          autoComplete="current-password"
          id={compact ? "compact-password" : "password"}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="password"
          type="password"
          value={password}
        />
      </div>
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
      <Button className="w-full rounded-lg" disabled={isSubmitting} type="submit">
        {compact ? <LogIn /> : <KeyRound />}
        {isSubmitting ? "登录中..." : "账号密码登录"}
      </Button>
    </form>
  );
}
