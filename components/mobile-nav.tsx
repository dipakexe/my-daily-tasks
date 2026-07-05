"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, LayoutDashboard, FolderKanban, ChevronRight, X } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { useProjects } from "@/hooks/use-projects"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
]

export function MobileNav() {
  const pathname = usePathname()
  const { data: projects } = useProjects()
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
        }
      />
      <SheetContent side="left" className="w-64 p-0">
        <div className="flex h-14 items-center justify-between gap-2 px-4 border-b">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold">
              P
            </div>
            <span className="font-semibold text-sm">PMS</span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/")
            return (
              <Button
                key={item.href}
                variant="ghost"
                render={<Link href={item.href} />}
                className={cn(
                  "w-full justify-start gap-3 font-normal",
                  isActive && "bg-accent text-accent-foreground font-medium"
                )}
                onClick={() => setOpen(false)}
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
                onClick={() => setOpen(false)}
              >
                <ChevronRight className="h-3 w-3 text-muted-foreground" />
                <span className="truncate">{project.name}</span>
              </Button>
            )
          })}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
