"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  FolderOpen,
  Code2,
  CircuitBoard,
  Cpu,
  Terminal,
  ClipboardList,
  BookOpen,
  User,
  Settings,
  School,
} from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navGroups = [
  {
    label: "Workspace",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
      { icon: FolderOpen, label: "Projects", href: "#" },
      { icon: Code2, label: "Code Editor", href: "#" },
      { icon: CircuitBoard, label: "Circuit Designer", href: "/circuits" },
      { icon: School, label: "Classroom", href: "/classroom" },
    ],
  },
  {
    label: "Tools",
    items: [
      { icon: Cpu, label: "Devices", href: "#" },
      { icon: Terminal, label: "Serial Monitor", href: "/serial-monitor" },
      { icon: ClipboardList, label: "Assignments", href: "#" },
      { icon: BookOpen, label: "Resources", href: "#" },
    ],
  },
  {
    label: "Account",
    items: [
      { icon: User, label: "Profile", href: "#" },
      { icon: Settings, label: "Settings", href: "#" },
    ],
  },
];

const bottomItems = [{ icon: User, label: "Help", href: "#" }];

const AppSidebar = () => {
  const { state } = useSidebar();
  const pathname = usePathname();

  return (
    <Sidebar variant="floating" collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center w-full gap-2 px-1 py-1">
              <Image src={"/studiox.jpeg"} alt="studiox" width={45} height={45} />

              {state === "expanded" && (
                <div className="flex flex-col gap-0.5 justify-center h-full transition-all">
                  <span className="text-lg leading-4 font-semibold uppercase">
                    Studio<span className="text-[#0065E0]">X</span>
                  </span>
                  <span className="text-xs leading-3 text-muted-foreground">
                    by RoboDynamics Labs
                  </span>
                </div>
              )}
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    className={`${pathname === item.href ? "bg-primary text-white hover:bg-primary hover:text-white" : ""}`}
                    asChild
                    tooltip={item.label}
                  >
                    <a href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />
        <SidebarMenu>
          {bottomItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton asChild>
                <a href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
