import { motion } from "framer-motion";

export default function RefreshPulse({ tick }: { tick: number }) {
  return (
    <motion.div
      key={tick}
      initial={{ scale: 0.8, opacity: 0.5 }}
      animate={{ scale: 1.1, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-6 right-6 w-3 h-3 rounded-full bg-green-400 shadow-lg"
    />
  );
}
