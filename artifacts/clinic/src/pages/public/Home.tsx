import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Leaf, Clock, ShieldCheck, Phone, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-primary/5 py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            className="flex-1 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Leaf className="h-4 w-4" /> Natural Healing
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight">
              Trusted Homeopathic Care in Lahore
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Experience the power of traditional homeopathic medicine with Dr. Muhammad Adeel. Gentle, effective, and tailored to your body's unique needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base">Book Consultation</Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-base">Explore Treatments</Button>
              </Link>
            </div>
          </motion.div>
          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative border-8 border-white">
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10 rounded-xl" />
              <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop" alt="Clinic interior" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <div>
                <p className="font-bold text-lg">Certified</p>
                <p className="text-sm text-muted-foreground">Expert Homeopath</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="p-6 rounded-2xl bg-card border shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                <Leaf className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Natural Remedies</h3>
              <p className="text-muted-foreground">Safe, non-toxic medicines formulated from natural substances to stimulate your body's healing.</p>
            </motion.div>
            <motion.div 
              className="p-6 rounded-2xl bg-card border shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Detailed Analysis</h3>
              <p className="text-muted-foreground">We spend time understanding your complete health history for accurate constitutional prescribing.</p>
            </motion.div>
            <motion.div 
              className="p-6 rounded-2xl bg-card border shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Holistic Care</h3>
              <p className="text-muted-foreground">Treating the person as a whole, rather than just suppressing isolated symptoms.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
