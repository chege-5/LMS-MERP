import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const variants = {
  initial: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
};

const MotionPage = ({ children, keyId }) => (
  <AnimatePresence mode="wait">
    <motion.div key={keyId} initial="initial" animate="enter" exit="exit" variants={variants}>
      {children}
    </motion.div>
  </AnimatePresence>
);

export default MotionPage;