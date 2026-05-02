import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="Ali Hajvery Homeopathic Clinic" className="h-10 w-10 object-contain" />
          <span className="font-semibold text-lg text-primary tracking-tight">Ali Hajvery Clinic</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
          <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
          <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/admin/login" className="hidden sm:inline-flex">
            <Button variant="outline" size="sm">Admin</Button>
          </Link>
          <Link href="/contact">
            <Button size="sm">Book Appointment</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
