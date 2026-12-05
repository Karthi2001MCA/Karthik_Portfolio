"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Opening boot curtain inspired by cinematic-portofilo's Scene 1 entry:
 * true black -> crimson ember progress bar -> dramatic split/fade reveal.
 */
export default function BootCurtain() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 950);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.35em" }}
            transition={{ duration: 0.5 }}
            className="font-ui mb-5 text-xs text-[var(--cream)] uppercase"
          >
            KARTHIK BABU · MMXXVI
          </motion.p>
          <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#de1b1c] via-[#ff3c14] to-[#ffa03c]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
