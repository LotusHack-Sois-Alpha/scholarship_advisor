"use client";

import { Bell, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

interface TopBarProps {
  user?: {
    name?: string | null;
    username?: string;
    role?: string;
  };
}

export function TopBar({ user }: TopBarProps) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-card/50 px-6">
      <div />
      <div className="flex items-center gap-3">
        <button className="relative rounded-lg p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
        </button>
        {user ? (
          <div className="flex items-center gap-3 ml-2 border-l border-border pl-4">
            <div className="flex flex-col text-right">
              <span className="text-sm font-medium leading-none">{user.username}</span>
              <span className="text-xs text-muted-foreground capitalize mt-1">{user.role}</span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold uppercase">
              {user.username?.charAt(0) || "U"}
            </div>
            <button
              onClick={() => signOut()}
              className="ml-2 rounded-lg p-2 text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-colors"
              title="Sign Out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold">
            ?
          </div>
        )}
      </div>
    </header>
  );
}
