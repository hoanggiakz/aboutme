"use client";

import { useActionState } from "react";
import { Lock } from "lucide-react";
import { loginAction, type ActionState } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: ActionState = { ok: false };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label>Email</Label>
        <Input type="email" name="email" autoComplete="email" required />
      </div>
      <div className="space-y-2">
        <Label>Password</Label>
        <Input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          minLength={8}
        />
      </div>
      {state.message ? (
        <p className="text-sm text-red-600 dark:text-red-400">{state.message}</p>
      ) : null}
      <Button className="w-full" disabled={pending}>
        <Lock className="h-4 w-4" />
        Sign in
      </Button>
    </form>
  );
}
