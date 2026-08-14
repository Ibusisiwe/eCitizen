"use client"

import { type LucideIcon } from "lucide-react"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/header/sidebar"

export function NavUser({
  user,
}: {
  user: {
    name: string
    email: string
    icon: LucideIcon
  }
}) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
        >
          <div className="h-8 w-8 rounded-lg">
            <user.icon />
          </div>
          <div className="grid max-w-48 flex-1 scrollbar-none overflow-x-auto text-left text-sm leading-tight">
            <span className="font-medium">{user.name}</span>
            <span className="text-xs">{user.email}</span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
