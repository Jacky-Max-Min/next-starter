"use client";

import { LogIn, LogOut, UserRound } from "lucide-react";
import { useState } from "react";
import { AuthLoginForm } from "@/components/auth-login-form";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";

export function AuthMenu() {
  const { authenticated, ready, session, signOut } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button className="rounded-lg" size="sm" variant="outline">
          {authenticated ? <UserRound /> : <LogIn />}
          {authenticated ? session?.displayName : "Sign in"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 p-3">
        {authenticated ? (
          <>
            <DropdownMenuLabel className="px-1">
              <div className="font-medium">{session?.displayName}</div>
              <div className="mt-1 text-xs font-normal text-muted-foreground">{session?.role}</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onSelect={signOut}>
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuLabel className="px-0">账号密码登录</DropdownMenuLabel>
            <p className="mb-3 text-xs text-muted-foreground">
              前端模板状态保存在本地；接入后端时替换 `signIn` 实现即可。
            </p>
            <AuthLoginForm compact onSuccess={() => setOpen(false)} />
            {!ready ? <p className="mt-2 text-xs text-muted-foreground">正在恢复登录状态...</p> : null}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
