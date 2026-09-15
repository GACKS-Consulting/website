"use client";
import {
  BarChart3,
  FileText,
  Layers,
  LayoutDashboard,
  LogOut,
  Moon,
  MousePointer2,
  Receipt,
  PiggyBank,
  Scale,
  Sun,
  WalletCards,
  Users,
  UserRoundPlus,
  UserCheck,
  FolderKanban,
  ListChecks,
  StickyNote,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { GacksLogo } from "@/components/gacks-logo";
import { useTheme } from "@/components/theme-provider";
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
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";

const reports = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Visitors", icon: Users },
  { name: "Pages & sections", icon: Layers },
  { name: "Interactions", icon: MousePointer2 },
];

export function AppSidebar({
  tab,
  onSelect,
  onError,
}: {
  tab?: string;
  onSelect?: (tab: string) => void;
  onError: (error: string) => void;
}) {
  const { dark, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const { isMobile, setOpenMobile } = useSidebar();
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-4 py-6 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-0">
        <a
          href="/dashboard/analytics"
          aria-label="GACKS dashboard"
          className="group-data-[collapsible=icon]:[&_.gacks-wordmark]:hidden group-data-[collapsible=icon]:[&_img]:size-8"
        >
          <GacksLogo />
        </a>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent><SidebarMenu><SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/dashboard'} tooltip="Overview">
              <Link href="/dashboard" onClick={() => { if (isMobile) setOpenMobile(false); }}><LayoutDashboard /><span>Overview</span></Link>
            </SidebarMenuButton>
          </SidebarMenuItem></SidebarMenu></SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Work</SidebarGroupLabel>
          <SidebarGroupContent><SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/notes')} tooltip="Notes">
                <Link href="/dashboard/notes" onClick={() => { if (isMobile) setOpenMobile(false); }}><StickyNote /><span>Notes</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/projects')} tooltip="Projects">
                <Link href="/dashboard/projects" onClick={() => { if (isMobile) setOpenMobile(false); }}><FolderKanban /><span>Projects</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/tasks')} tooltip="Tasks">
                <Link href="/dashboard/tasks" onClick={() => { if (isMobile) setOpenMobile(false); }}><ListChecks /><span>Tasks</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu></SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>CRM</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {[
                {
                  label: "Leads",
                  href: "/dashboard/crm/leads",
                  icon: UserRoundPlus,
                },
                {
                  label: "Clients",
                  href: "/dashboard/crm/clients",
                  icon: UserCheck,
                },
              ].map(({ label, href, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(href)}
                    tooltip={label}
                  >
                    <Link
                      href={href}
                      onClick={() => {
                        if (isMobile) setOpenMobile(false);
                      }}
                    >
                      <Icon />
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Billing</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {[
                {
                  label: "Quotations",
                  href: "/dashboard/quotations",
                  icon: FileText,
                },
                {
                  label: "Invoices",
                  href: "/dashboard/invoices",
                  icon: Receipt,
                },
                {
                  label: "Payments",
                  href: "/dashboard/payments",
                  icon: WalletCards,
                },
              ].map(({ label, href, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(href)}
                    tooltip={label}
                  >
                    <Link
                      href={href}
                      onClick={() => {
                        if (isMobile) setOpenMobile(false);
                      }}
                    >
                      <Icon />
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Finance</SidebarGroupLabel>
          <SidebarGroupContent><SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === '/dashboard/finance'} tooltip="Money in & out">
                <Link href="/dashboard/finance" onClick={() => { if (isMobile) setOpenMobile(false); }}><Scale /><span>Money in &amp; out</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/finance/budgets')} tooltip="Budget pots">
                <Link href="/dashboard/finance/budgets" onClick={() => { if (isMobile) setOpenMobile(false); }}><PiggyBank /><span>Budget pots</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu></SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel className="gap-2">
            <BarChart3 className="size-3.5" />
            Analytics
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {reports.map(({ name, icon: Icon }) => (
                <SidebarMenuItem key={name}>
                  <SidebarMenuButton
                    isActive={
                      pathname.startsWith("/dashboard/analytics") &&
                      tab === name
                    }
                    tooltip={name}
                    onClick={() => {
                      if (onSelect) onSelect(name);
                      else
                        router.push(
                          `/dashboard/analytics?view=${encodeURIComponent(name)}`,
                        );
                      if (isMobile) setOpenMobile(false);
                    }}
                  >
                    <Icon />
                    <span>{name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel>Administration</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/users')} tooltip="Users">
                  <Link href="/dashboard/users" onClick={() => { if (isMobile) setOpenMobile(false); }}><Users /><span>Users</span></Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="pb-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={dark ? "Light appearance" : "Dark appearance"}
              onClick={toggleTheme}
            >
              {dark ? <Sun /> : <Moon />}
              <span>{dark ? "Light appearance" : "Dark appearance"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Sign out"
              onClick={async () => {
                try {
                  const r = await fetch("/api/auth/logout", { method: "POST" });
                  if (!r.ok) throw Error();
                  window.location.assign("/login");
                } catch {
                  onError("Could not sign out. Please try again.");
                }
              }}
            >
              <LogOut />
              <span>Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
