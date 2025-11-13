import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './../styles/welcom.css'

const WelcomePopup: React.FC = () => {
  const [show, setShow] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 3000); // Show after 3s
    const hideTimer = setTimeout(() => setShow(false), 6000); // Hide after 3 more seconds

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="welcome-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.1, 1], opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="welcome-popup"
          >
            <motion.img
              src="https://cdn-icons-png.flaticon.com/512/9437/9437514.png"
              alt="Hi"
              className="welcome-image"
              animate={{ rotate: [-10, 10, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
            />
            <div className="welcome-content">
              <h3 className="welcome-title">Hi! Warm Welcome! 🎉</h3>
              <p className="welcome-text">
                Streamline your restaurant management with ease. From orders to inventory, we've got you covered!
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomePopup;