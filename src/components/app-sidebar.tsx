"use client";

import * as React from "react";
import {
  Frame,
  LayoutDashboard,
  Mail,
  PhoneCall,
  Plus,
  Tag,
  Tickets,
  User,
  Users,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavSupport } from "@/components/nav-support";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import Logo from "./logo";

// This is sample data.
const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "#",
      icon: LayoutDashboard,
      isActive: false,
      hasChildren: false,
    },
    {
      title: "Agents",
      url: "#",
      icon: User,
      hasChildren: true,
      actions: [
        {
          name: "New Agent",
          icon: Plus,
          url: "/agents/new",
        },
        {
          name: "Invite Member",
          icon: Mail,
          url: "/dashboard/invite",
        },
      ],
      items: [
        {
          title: "Human",
          url: "/agents/human",
        },
        {
          title: "AI",
          url: "/agents/ai",
        },
        {
          title: "Members",
          url: "/dashboard/members",
        },
      ],
    },
    {
      title: "Tags",
      url: "/tags",
      icon: Tag,
      actions: [
        {
          name: "New Tag",
          icon: Plus,
          url: "/tags/new",
        },
      ],
      hasChildren: false,
    },
    {
      title: "Customers",
      url: "/customers",
      icon: Users,
      actions: [
        {
          name: "New Customer",
          icon: Plus,
          url: "/customers/new",
        },
      ],
      hasChildren: false,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { open } = useSidebar();
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="px-2">
          {!open ? <h2 className="text-xl font-bold">O</h2> : <Logo />}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSupport />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
