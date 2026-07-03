"use client";

import { ArrowRight, KeyRound, LayoutDashboard, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AuthLoginForm } from "@/components/auth-login-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";

export default function LoginPage() {
  const router = useRouter();
  const { authenticated, ready } = useAuth();

  useEffect(() => {
    if (ready && authenticated) {
      router.replace("/demo");
    }
  }, [authenticated, ready, router]);

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute -left-32 top-20 size-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 size-[30rem] rounded-full bg-emerald-500/10 blur-3xl" />

      <section className="container relative mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-4 py-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-8">
          <Image alt="Venzo" height={32} priority src="/logo.webp" width={150} style={{ height: "auto" }} />
          <div className="space-y-4">
            <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary">
              Frontend Template
            </Badge>
            <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-foreground">
              登录后进入前端开发 Demo 模板
            </h1>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">
              首页只负责账号密码登录。登录成功后进入 `/demo`，在那里展示业务页组件、数据表格、状态反馈和接入约定。
            </p>
          </div>
          <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              { label: "账号密码", icon: KeyRound },
              { label: "业务模板", icon: LayoutDashboard },
              { label: "受保护页面", icon: ShieldCheck }
            ].map((item) => (
              <div className="rounded-lg border bg-card/70 p-4 text-sm" key={item.label}>
                <item.icon className="mb-3 size-5 text-primary" />
                <p className="font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <Card className="relative border-primary/20 bg-card/85 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur-xl">
          <CardHeader className="space-y-2">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <KeyRound className="size-5 text-primary" />
              账号密码登录
            </CardTitle>
            <CardDescription>当前是前端模板登录态，后续把 `useAuth.signIn` 替换为真实接口即可。</CardDescription>
          </CardHeader>
          <CardContent>
            {ready && authenticated ? (
              <div className="space-y-4">
                <Skeleton className="h-10" />
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  正在进入 Demo
                  <ArrowRight className="size-4" />
                </p>
              </div>
            ) : (
              <AuthLoginForm onSuccess={() => router.replace("/demo")} />
            )}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
