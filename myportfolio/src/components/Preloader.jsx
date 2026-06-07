import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ backgroundColor: '#ffffff' }}
        >
          <div className="relative flex items-center justify-center w-36 h-36">

            {/* #FCE6BB thick circle draws 1 full round */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90"
              viewBox="0 0 144 144"
            >
              <motion.circle
                cx="72" cy="72" r={radius}
                fill="none"
                stroke="#FCE6BB"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              />
            </svg>

            {/* SR Logo: black circle + white SR */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
              className="w-20 h-20 rounded-full bg-black flex items-center justify-center z-10"
            >
              <span
                className="text-white text-xl font-bold select-none tracking-widest"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                SR
              </span>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}   