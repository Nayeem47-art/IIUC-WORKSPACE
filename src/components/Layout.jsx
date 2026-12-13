import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const linkCls = ({ isActive }) =>
  cn("rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:bg-secondary",
    isActive ? "bg-secondary text-primary" : "text-foreground/80");

export default function Layout() {
  const { user, canEnter, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const close = () => setOpen(false);
  const out = async () => { close(); await logout(); nav("/login", { replace: true }); };

  return (
    <div className="flex min-h-screen flex-col">
      <div className="bg-primary px-4 py-1.5 text-center text-xs font-semibold tracking-wide text-primary-foreground">
        International Islamic University, Chattogram
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3" aria-label="Main">
          <Link to="/" onClick={close} className="mr-auto flex items-center gap-2 font-display text-2xl font-bold">
            <GraduationCap className="h-6 w-6 text-primary" /> Campus Workspace
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            <NavLink to="/" end className={linkCls}>Home</NavLink>
            {canEnter && <><NavLink to="/dashboard" className={linkCls}>Dashboard</NavLink><NavLink to="/notes" className={linkCls}>My Notes</NavLink></>}
            {canEnter ? (
              <>
                <span className="ml-3 max-w-[220px] truncate text-sm text-muted-foreground" title={user.email}>{user.email}</span>
                <Button variant="outline" size="sm" onClick={out}>Sign out</Button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkCls}>Sign in</NavLink>
                <Button asChild size="sm"><Link to="/register">Register</Link></Button>
              </>
            )}
          </div>
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </nav>
        {open && (
          <div className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
            <NavLink to="/" end onClick={close} className={linkCls}>Home</NavLink>
            {canEnter ? (
              <>
                <NavLink to="/dashboard" onClick={close} className={linkCls}>Dashboard</NavLink>
                <NavLink to="/notes" onClick={close} className={linkCls}>My Notes</NavLink>
                <p className="truncate px-3 py-1 text-sm text-muted-foreground">{user.email}</p>
                <Button variant="outline" onClick={out}>Sign out</Button>
              </>
            ) : (
              <>
                <NavLink to="/login" onClick={close} className={linkCls}>Sign in</NavLink>
                <NavLink to="/register" onClick={close} className={linkCls}>Register</NavLink>
              </>
            )}
          </div>
        )}
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-border px-4 py-6 text-center text-sm text-muted-foreground">
        IIUC Campus Workspace · Course data from IIUC bachelor programme pages
      </footer>
    </div>
  );
}
