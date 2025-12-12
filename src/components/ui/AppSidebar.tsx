import { Calendar, Home, Inbox, Search, Settings, type LucideIcon } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

type Item = {
  title: string
  url: string
  icon: LucideIcon
}

const items: Item[] = [
  { title: "¿Quiénes somos?", url: "/quienes-somos", icon: Home },
  { title: "Integrantes", url: "/integrantes", icon: Inbox },
  { title: "Semilleros", url: "/semilleros", icon: Search },
  { title: "Lineas de Investigación", url: "/lineas_investigacion", icon: Calendar },

]

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent className="bg-[#0F172A]">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item: Item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url} className="text-gray-100">
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}