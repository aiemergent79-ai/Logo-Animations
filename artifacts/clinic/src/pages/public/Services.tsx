import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pill, Activity, BrainCircuit, Baby, Bone, Heart } from "lucide-react";

const services = [
  {
    title: "Chronic Diseases",
    description: "Long-term management and constitutional prescribing for conditions like asthma, arthritis, and diabetes.",
    icon: Activity
  },
  {
    title: "Skin Conditions",
    description: "Safe treatments for eczema, psoriasis, acne, and other dermatological issues without topical steroids.",
    icon: Pill
  },
  {
    title: "Mental Health",
    description: "Gentle support for anxiety, depression, insomnia, and stress-related disorders.",
    icon: BrainCircuit
  },
  {
    title: "Pediatric Care",
    description: "Sweet, easy-to-take medicines for common childhood ailments, immunity building, and behavioral issues.",
    icon: Baby
  },
  {
    title: "Joint & Muscle Pain",
    description: "Relief for backache, sciatica, gout, and rheumatic pains using natural remedies.",
    icon: Bone
  },
  {
    title: "Digestive Disorders",
    description: "Effective solutions for IBS, acid reflux, chronic constipation, and food intolerances.",
    icon: Heart
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Services() {
  return (
    <div className="w-full pt-16 pb-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div 
          className="max-w-3xl mx-auto text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Our Treatments</h1>
          <p className="text-lg text-muted-foreground">
            Comprehensive homeopathic care for acute and chronic conditions. We treat the whole person, ensuring lasting recovery.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full border border-border shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
