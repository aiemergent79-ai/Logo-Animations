import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center">
              <span className="text-primary font-bold text-xs">AH</span>
            </div>
            <span className="font-bold text-lg">Ali Hajvery Clinic</span>
          </div>
          <p className="text-primary-foreground/80 max-w-md">
            Providing trusted, natural, and effective homeopathic healing for the community. Professional care rooted in traditional wisdom.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="text-primary-foreground/80 hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/about" className="text-primary-foreground/80 hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/services" className="text-primary-foreground/80 hover:text-white transition-colors">Services</Link></li>
            <li><Link href="/contact" className="text-primary-foreground/80 hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
          <address className="not-italic text-primary-foreground/80 space-y-2">
            <p>Street no 5, Ghari Shahu</p>
            <p>Main Bazar Lahore</p>
            <p>Phone: 0309-8283464</p>
            <p>Email: Adeelakram71092@gmail.com</p>
          </address>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/60 text-sm">
        <p>&copy; {new Date().getFullYear()} Ali Hajvery Homeopathic Clinic. All rights reserved.</p>
      </div>
    </footer>
  );
}
