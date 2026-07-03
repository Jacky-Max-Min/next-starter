"use client";

import type { ColumnDef } from "@tanstack/react-table";
import {
  Activity,
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Clock3,
  Code2,
  Database,
  FileText,
  Layers3,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  Table2,
  UsersRound
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DataTable } from "@/components/data-table";
import { PageContainer } from "@/components/page-container";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

type DemoStatus = "Live" | "Pending" | "Review";

type DemoRecord = {
  id: string;
  name: string;
  owner: string;
  status: DemoStatus;
  amount: string;
  progress: number;
  updatedAt: string;
};

const demoRecords: DemoRecord[] = [
  { id: "TMP-001", name: "Portfolio overview", owner: "Frontend", status: "Live", amount: "$1.24M", progress: 92, updatedAt: "2 min ago" },
  { id: "TMP-002", name: "Risk monitor", owner: "Ops", status: "Pending", amount: "$842K", progress: 68, updatedAt: "18 min ago" },
  { id: "TMP-003", name: "Settlement queue", owner: "Finance", status: "Review", amount: "$316K", progress: 41, updatedAt: "1 hr ago" },
  { id: "TMP-004", name: "User activity", owner: "Growth", status: "Live", amount: "$98K", progress: 84, updatedAt: "Today" }
];

const metricCards = [
  { label: "Total Volume", value: "$2.49M", detail: "+12.8% vs last week", icon: Activity },
  { label: "Active Users", value: "1,284", detail: "324 users online", icon: UsersRound },
  { label: "Success Rate", value: "99.2%", detail: "Stable service health", icon: ShieldCheck },
  { label: "Data Sources", value: "8", detail: "GraphQL / REST ready", icon: Database }
];

const templateSections = [
  {
    title: "页面骨架",
    description: "使用 PageContainer + Card 组织页面，先摘要再细节，避免业务页布局散乱。",
    icon: LayoutDashboard
  },
  {
    title: "数据展示",
    description: "列表统一走 DataTable，状态统一走 Badge，加载和错误状态保持相同视觉语言。",
    icon: Table2
  },
  {
    title: "接口接入",
    description: "React Query / GraphQL 数据只替换 data source，不重写页面结构和组件组合。",
    icon: Code2
  }
];

const statusClassName: Record<DemoStatus, string> = {
  Live: "border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Pending: "border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Review: "border-sky-500/30 bg-sky-500/15 text-sky-700 dark:text-sky-300"
};

const columns: ColumnDef<DemoRecord>[] = [
  {
    accessorKey: "name",
    header: "模块",
    cell: ({ row }) => (
      <div className="min-w-64">
        <div className="flex items-center gap-2 font-medium">
          <Layers3 className="size-4 text-primary" />
          {row.original.name}
        </div>
        <div className="mt-1 font-mono text-xs text-muted-foreground">{row.original.id}</div>
      </div>
    )
  },
  {
    accessorKey: "owner",
    header: "负责人",
    cell: ({ row }) => <span className="font-medium">{row.original.owner}</span>
  },
  {
    accessorKey: "status",
    header: "状态",
    cell: ({ row }) => (
      <Badge variant="outline" className={statusClassName[row.original.status]}>
        {row.original.status}
      </Badge>
    )
  },
  {
    accessorKey: "amount",
    header: "数值",
    cell: ({ row }) => <span className="text-sm font-semibold">{row.original.amount}</span>
  },
  {
    accessorKey: "progress",
    header: "进度",
    cell: ({ row }) => (
      <div className="min-w-32">
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: `${row.original.progress}%` }} />
        </div>
        <div className="mt-1 text-xs text-muted-foreground">{row.original.progress}% complete</div>
      </div>
    )
  },
  {
    accessorKey: "updatedAt",
    header: "更新",
    cell: ({ row }) => (
      <span className="inline-flex items-center gap-1 text-muted-foreground">
        <Clock3 className="size-3.5" />
        {row.original.updatedAt}
      </span>
    )
  }
];

export default function DemoPage() {
  const router = useRouter();
  const { authenticated, ready, session } = useAuth();

  useEffect(() => {
    if (ready && !authenticated) {
      router.replace("/");
    }
  }, [authenticated, ready, router]);

  if (!ready || !authenticated) {
    return (
      <PageContainer>
        <Skeleton className="h-32" />
        <Skeleton className="h-96" />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Card className="relative overflow-hidden border-primary/20 bg-[linear-gradient(135deg,rgba(57,152,255,0.16),rgba(255,255,255,0.04)_40%,rgba(16,185,129,0.12))]">
        <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-emerald-400/20 bg-emerald-400/10 blur-sm" />
        <CardHeader className="relative">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="space-y-4">
              <Image alt="Venzo" height={28} priority src="/logo.webp" width={132} style={{ height: "auto" }} />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span>Frontend</span>
                  <span>/</span>
                  <span>Template</span>
                  <span>/</span>
                  <span className="text-foreground">Component Demo</span>
                  <Badge variant="outline" className="ml-1 border-primary/30 bg-primary/10 text-primary">
                    {session?.role}
                  </Badge>
                </div>
                <CardTitle className="max-w-3xl text-4xl font-semibold tracking-normal">
                  前端开发展示模板
                </CardTitle>
                <CardDescription className="max-w-2xl">
                  登录后的 Demo 页专门展示业务页怎么组织：顶部摘要、核心指标、状态反馈、Tab 内容区和数据表格。
                </CardDescription>
              </div>
            </div>
            <CardAction className="flex gap-2">
              <Button className="rounded-lg">
                <Sparkles />
                Use Template
              </Button>
            </CardAction>
          </div>
        </CardHeader>
        <CardContent className="relative">
          <div className="grid gap-4 md:grid-cols-4">
            {metricCards.map((metric) => (
              <div className="rounded-lg border border-white/10 bg-background/35 p-4" key={metric.label}>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <metric.icon className="size-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-semibold">{metric.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{metric.detail}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <section className="grid gap-4 lg:grid-cols-3">
        {templateSections.map((section) => (
          <Card className="bg-surface" key={section.title}>
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <section.icon className="size-5" />
              </div>
              <CardTitle>{section.title}</CardTitle>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-primary/30 bg-[linear-gradient(135deg,#0b6fd3,#2386f1)] text-primary-foreground">
          <CardHeader>
            <CardDescription className="text-primary-foreground/75">Page Composition</CardDescription>
            <CardTitle className="text-3xl">推荐业务页结构</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 text-sm text-primary-foreground/75 sm:grid-cols-3">
            <div>
              <p className="font-medium text-primary-foreground">1. Summary</p>
              <p className="mt-1">Hero + 指标卡，先说明页面用途和关键数据。</p>
            </div>
            <div>
              <p className="font-medium text-primary-foreground">2. Details</p>
              <p className="mt-1">Card / Tabs 承载表单、状态和说明。</p>
            </div>
            <div>
              <p className="font-medium text-primary-foreground">3. Data</p>
              <p className="mt-1">DataTable 展示列表，状态用 Badge 标准化。</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-surface">
          <CardHeader>
            <CardDescription>Current Session</CardDescription>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="size-5 text-primary" />
              {session?.displayName}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center justify-between gap-4">
              <span>Auth mode</span>
              <Badge variant="outline">Account / Password</Badge>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Role</span>
              <span className="font-medium text-foreground">{session?.role}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Template route</span>
              <span className="font-mono text-xs text-foreground">/demo</span>
            </div>
          </CardContent>
        </Card>
      </section>

      <Tabs defaultValue="table" className="gap-4">
        <TabsList>
          <TabsTrigger value="table">
            <Table2 />
            DataTable
          </TabsTrigger>
          <TabsTrigger value="states">
            <AlertCircle />
            States
          </TabsTrigger>
          <TabsTrigger value="usage">
            <FileText />
            Usage
          </TabsTrigger>
        </TabsList>

        <TabsContent value="table">
          <Card className="bg-surface">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="size-5 text-primary" />
                数据列表展示
              </CardTitle>
              <CardDescription>
                用 `ColumnDef` 定义列，用 `DataTable` 统一渲染排序、空状态、Loading 和包裹样式。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable columns={columns} data={demoRecords} variant="wrapped" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="states">
          <section className="grid gap-4 lg:grid-cols-3">
            <Card className="bg-surface">
              <CardHeader>
                <CardTitle>Alert</CardTitle>
                <CardDescription>用于接口错误、提示和关键状态。</CardDescription>
              </CardHeader>
              <CardContent>
                <Alert>
                  <CheckCircle2 />
                  <AlertTitle>数据已同步</AlertTitle>
                  <AlertDescription>最近一次刷新成功，列表可以直接渲染。</AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            <Card className="bg-surface">
              <CardHeader>
                <CardTitle>Skeleton</CardTitle>
                <CardDescription>接口加载时保持页面布局稳定。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-16" />
                <Skeleton className="h-16" />
              </CardContent>
            </Card>

            <Card className="bg-surface">
              <CardHeader>
                <CardTitle>Badges</CardTitle>
                <CardDescription>状态不要用散落颜色，统一封装映射。</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {Object.keys(statusClassName).map((status) => (
                  <Badge className={cn(statusClassName[status as DemoStatus])} key={status} variant="outline">
                    {status}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </section>
        </TabsContent>

        <TabsContent value="usage">
          <Card className="bg-surface">
            <CardHeader>
              <CardTitle>接入约定</CardTitle>
              <CardDescription>给前端开发的最小规则，避免每个页面重新发明样式。</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="grid gap-3 md:grid-cols-3">
                <div className="rounded-lg border bg-background p-4">
                  <p className="font-medium">页面容器</p>
                  <p className="mt-2 text-muted-foreground">所有业务页优先用 `PageContainer` 控制宽度、边距和间距。</p>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <p className="font-medium">数据展示</p>
                  <p className="mt-2 text-muted-foreground">列表用 `DataTable`，卡片用 `Card`，状态用 `Badge`。</p>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <p className="font-medium">登录状态</p>
                  <p className="mt-2 text-muted-foreground">账号密码状态来自 `useAuth`，后续只替换后端登录请求。</p>
                </div>
              </div>
              <Separator />
              <p className="text-muted-foreground">
                真实接口接入时，把当前 Demo 数据替换为 React Query / GraphQL 返回值，保留同样的组件组合即可。
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
