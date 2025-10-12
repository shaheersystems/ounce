"use client";

import {
  Folder,
  Forward,
  MoreHorizontal,
  ChevronRight,
  Tickets,
  Trash2,
  type LucideIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSubItem,
  SidebarMenuSub,
  useSidebar,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@radix-ui/react-collapsible";

export function NavSupport() {
  const stauses = [
    {
      status: "All",
      url: "/tickets",
      color: "bg-blue-500",
    },
    {
      status: "Open",
      url: "/tickets/open",
      color: "bg-green-500",
    },
    {
      status: "Snoozed",
      url: "/tickets/snoozed",
      color: "bg-yellow-500",
    },
    {
      status: "Closed",
      url: "/tickets/closed",
      color: "bg-red-500",
    },
  ];
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Support</SidebarGroupLabel>
      <SidebarMenu>
        <Collapsible asChild className="group/collapsible">
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton tooltip="Tickets">
                <Tickets className="w-4 h-4" />
                <span>Tickets</span>
                {stauses.length > 0 && (
                  <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                )}
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                {stauses.map((status) => (
                  <SidebarMenuSubItem key={status.status}>
                    <SidebarMenuSubButton asChild>
                      <a href={status.url}>
                        <div
                          className={status.color + " w-2 h-2 rounded-full"}
                        />
                        <span>{status.status}</span>
                      </a>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
      </SidebarMenu>
    </SidebarGroup>
  );
}
