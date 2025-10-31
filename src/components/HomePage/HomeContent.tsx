import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export function HomeContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mt-32"
    >
      <h1 className="text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#F9ECF8] to-[#438499]">
        Stephen Aris
      </h1>
      <p className="text-xl text-[#F9ECF8] mb-8 opacity-90">
       Hello
      </p>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-[#8B0F97] to-[#2D4B5C] text-[#F9ECF8] px-8 py-3 rounded-full font-medium flex items-center mx-auto shadow-lg hover:shadow-xl transition-shadow"
      >
        <Star className="w-5 h-5 mr-2" />
        Get Started
      </motion.button>
    </motion.div>
  );
}