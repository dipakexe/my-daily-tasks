"use client"

import { useUser } from "@/hooks/use-user"
import { MobileNav } from "./mobile-nav"
import { ThemeToggle } from "./theme-toggle"
import { UserMenu } from "./user-menu"

export function Navbar() {
  const { data: user } = useUser()

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:px-6">
      <MobileNav />
      <div className="flex-1" />
      <ThemeToggle />
      {user && <UserMenu email={user.email!} name={user.user_metadata?.full_name} />}
    </header>
  )
}
