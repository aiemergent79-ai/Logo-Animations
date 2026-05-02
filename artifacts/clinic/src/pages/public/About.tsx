import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="w-full pt-16 pb-24">
      <div className="container mx-auto px-4">
        <motion.div 
          className="max-w-3xl mx-auto text-center space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">About The Clinic</h1>
          <p className="text-lg text-muted-foreground">
            Ali Hajvery Homeopathic Clinic has been a beacon of natural healing in Lahore for over a decade. We believe in treating the root cause, not just the symptoms.
          </p>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative"
          >
             <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10" />
             <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1000&auto=format&fit=crop" alt="Doctor" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-serif font-bold">Dr. Muhammad Adeel</h2>
            <h3 className="text-xl text-primary font-medium">Lead Homeopathic Physician</h3>
            <p className="text-muted-foreground leading-relaxed">
              Dr. Adeel is a passionate advocate for classical homeopathy. With years of clinical experience, he has successfully treated chronic and acute conditions, helping patients achieve lasting wellness without the side effects of conventional medicine.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              His approach combines a deep understanding of homeopathic materia medica with a compassionate, patient-centered methodology. Every consultation is detailed, ensuring that all aspects of a patient's physical and mental health are considered before prescribing a remedy.
            </p>
            <div className="pt-6 border-t">
              <h4 className="font-bold mb-4">Our Philosophy</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">1</span>
                  <span><strong>Do No Harm:</strong> Gentle remedies that stimulate the body's vital force.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">2</span>
                  <span><strong>Individualized Care:</strong> No two patients are the same, even with the same diagnosis.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">3</span>
                  <span><strong>Root Cause Healing:</strong> We aim to cure the underlying issue.</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
