"use client";

import { Code2, Database, LayoutDashboard, LogIn, Table2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const templateNavItems = [
  {
    title: "Demo Overview",
    href: "/demo",
    icon: LayoutDashboard,
    description: "页面骨架"
  },
  {
    title: "Data Table",
    href: "/demo",
    icon: Table2,
    description: "列表展示"
  },
  {
    title: "State Patterns",
    href: "/demo",
    icon: Database,
    description: "加载 / 错误 / 空态"
  },
  {
    title: "Usage Guide",
    href: "/demo",
    icon: Code2,
    description: "接入约定"
  }
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r border-white/10 bg-[#020914]">
      <SidebarHeader className="px-5 pb-6 pt-7">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="h-auto justify-start rounded-lg px-0 py-0 hover:bg-transparent"
              size="lg"
              tooltip="Venzo Template"
            >
              <Link href="/demo" className="flex items-center gap-3">
                <Image alt="Venzo" height={22} src="/logo.webp" width={118} style={{ height: "auto", width: "118px" }} />
                <span className="sr-only">Venzo Template</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-4">
        <SidebarGroup className="px-0">
          <SidebarGroupLabel className="mb-3 h-auto px-2 text-[12px] font-medium uppercase tracking-[0.14em] text-white/55">
            Template
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {templateNavItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                      className={cn(
                        "h-14 rounded-xl border border-white/8 bg-white/[0.035] px-3 text-white transition-colors hover:bg-white/[0.07] hover:text-white",
                        "data-active:border-[#147cff]/70 data-active:bg-[linear-gradient(145deg,rgba(20,124,255,0.22),rgba(7,17,31,0.95))] data-active:text-white data-active:shadow-[inset_2px_0_0_#147cff]"
                      )}
                    >
                      <Link href={item.href} className="flex min-w-0 items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.055] text-white/82">
                          <item.icon className="size-4" />
                        </span>
                        <span className="min-w-0 group-data-[collapsible=icon]:hidden">
                          <span className="block truncate text-sm font-semibold leading-5">{item.title}</span>
                          <span className="block truncate text-xs text-white/45">{item.description}</span>
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-4 pb-5 pt-4">
        <SidebarMenu className="rounded-xl border border-white/10 bg-[#050d19]/85 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="h-10 justify-start rounded-lg px-2 text-white hover:bg-white/[0.06] hover:text-white"
              tooltip="Back to login"
            >
              <Link href="/" className="flex items-center gap-3">
                <LogIn className="size-4 text-white/75" />
                <span className="text-sm font-medium">Login</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
