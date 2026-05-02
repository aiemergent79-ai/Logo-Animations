import { Link, useLocation } from "wouter";
import { useAdminAuth } from "@/lib/auth";
import { useAdminLogout } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Pill,
  CreditCard,
  PackageSearch,
  MessageSquare,
  LogOut,
  Menu
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { toast } from "sonner";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/patients", label: "Patients", icon: Users },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/admin/prescriptions", label: "Prescriptions", icon: Pill },
  { href: "/admin/billing", label: "Billing", icon: CreditCard },
  { href: "/admin/inventory", label: "Inventory", icon: PackageSearch },
  { href: "/admin/messages", label: "Messages", icon: MessageSquare },
];

export function AdminSidebar() {
  const [location, setLocation] = useLocation();
  const { user } = useAdminAuth();
  const logout = useAdminLogout();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        toast.success("Logged out successfully");
        setLocation("/admin/login");
      },
    });
  };

  const NavLinks = () => (
    <>
      <div className="flex flex-col gap-1 flex-1 py-4">
        {navItems.map((item) => {
          const isActive = location === item.href || (location.startsWith(item.href) && item.href !== "/admin");
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </span>
            </Link>
          );
        })}
      </div>
      <div className="mt-auto pt-4 border-t">
        <div className="px-3 py-2 text-sm text-muted-foreground mb-2 truncate">
          {user?.email}
        </div>
        <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground" onClick={handleLogout}>
          <LogOut className="h-5 w-5" />
          Logout
        </Button>
      </div>
    </>
  );

  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="md:hidden fixed top-4 left-4 z-40">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-4 flex flex-col h-full">
          <div className="flex items-center gap-2 px-2 py-4 border-b">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xs">AH</span>
            </div>
            <span className="font-bold text-lg text-primary">Clinic Admin</span>
          </div>
          <NavLinks />
        </SheetContent>
      </Sheet>

      <div className="hidden md:flex w-64 flex-col border-r bg-card min-h-screen p-4 sticky top-0">
        <div className="flex items-center gap-2 px-2 py-4 border-b">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xs">AH</span>
          </div>
          <span className="font-bold text-lg text-primary">Clinic Admin</span>
        </div>
        <NavLinks />
      </div>
    </>
  );
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAdminAuth();
  const [, setLocation] = useLocation();

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div></div>;
  }

  if (!user) {
    setLocation("/admin/login");
    return null;
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-4 md:p-8 w-full max-w-full overflow-hidden">
        {children}
      </main>
    </div>
  );
}
