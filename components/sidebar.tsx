"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  FolderKanban,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useProjects } from "@/hooks/use-projects"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
]

export function Sidebar() {
  const pathname = usePathname()
  const { data: projects } = useProjects()

  return (
    <aside className="hidden md:flex md:w-60 lg:w-72 flex-col border-r bg-sidebar h-svh sticky top-0">
      <div className="flex h-14 items-center gap-2 px-4 border-b">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold">
          P
        </div>
        <span className="font-semibold text-sm">PMS</span>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Button
              key={item.href}
              variant="ghost"
              render={<Link href={item.href} />}
              className={cn(
                "w-full justify-start gap-3 font-normal",
                isActive && "bg-accent text-accent-foreground font-medium"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Button>
          )
        })}

        <Separator className="my-3" />

        <p className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Projects
        </p>

        {projects?.map((project) => {
          const isActive = pathname === `/projects/${project.id}`
          return (
            <Button
              key={project.id}
              variant="ghost"
              render={<Link href={`/projects/${project.id}`} />}
              className={cn(
                "w-full justify-start gap-3 font-normal text-sm",
                isActive && "bg-accent text-accent-foreground font-medium"
              )}
            >
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
              <span className="truncate">{project.name}</span>
            </Button>
          )
        })}
      </nav>
    </aside>
  )
}
