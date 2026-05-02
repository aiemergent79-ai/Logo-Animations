import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth";
import NotFound from "@/pages/not-found";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/layout/AdminLayout";

import Home from "@/pages/public/Home";
import About from "@/pages/public/About";
import Services from "@/pages/public/Services";
import Contact from "@/pages/public/Contact";

import Login from "@/pages/admin/Login";
import Dashboard from "@/pages/admin/Dashboard";
import Patients from "@/pages/admin/Patients";
import Appointments from "@/pages/admin/Appointments";
import Prescriptions from "@/pages/admin/Prescriptions";
import Billing from "@/pages/admin/Billing";
import Inventory from "@/pages/admin/Inventory";
import Messages from "@/pages/admin/Messages";

const queryClient = new QueryClient();

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/">
        <PublicLayout><Home /></PublicLayout>
      </Route>
      <Route path="/about">
        <PublicLayout><About /></PublicLayout>
      </Route>
      <Route path="/services">
        <PublicLayout><Services /></PublicLayout>
      </Route>
      <Route path="/contact">
        <PublicLayout><Contact /></PublicLayout>
      </Route>

      <Route path="/admin/login" component={Login} />
      
      <Route path="/admin">
        <AdminLayout><Dashboard /></AdminLayout>
      </Route>
      <Route path="/admin/patients">
        <AdminLayout><Patients /></AdminLayout>
      </Route>
      <Route path="/admin/appointments">
        <AdminLayout><Appointments /></AdminLayout>
      </Route>
      <Route path="/admin/prescriptions">
        <AdminLayout><Prescriptions /></AdminLayout>
      </Route>
      <Route path="/admin/billing">
        <AdminLayout><Billing /></AdminLayout>
      </Route>
      <Route path="/admin/inventory">
        <AdminLayout><Inventory /></AdminLayout>
      </Route>
      <Route path="/admin/messages">
        <AdminLayout><Messages /></AdminLayout>
      </Route>

      <Route>
        <PublicLayout><NotFound /></PublicLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
