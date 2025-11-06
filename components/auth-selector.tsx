"use client"

import { useStore } from "@/hooks/use-store"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

export function AuthSelector() {
  const { store } = useStore()
  const { currentUser, loginAsUser, logout } = useAuth()

  if (!currentUser) {
    return <div className="text-sm text-muted-foreground">No user logged in</div>
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2 bg-transparent">
          <span className="text-sm">
            {currentUser.email} ({currentUser.role})
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-2 py-1.5 text-sm font-semibold">Switch User</div>
        <DropdownMenuSeparator />
        {store.companies.length > 0 && (
          <>
            {store.users
              .filter((u) => u.companyId === currentUser.companyId)
              .map((user) => (
                <DropdownMenuItem key={user.id} onClick={() => loginAsUser(user.id)}>
                  {user.email} ({user.role})
                </DropdownMenuItem>
              ))}
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
