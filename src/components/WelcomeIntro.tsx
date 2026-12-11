
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function WelcomeIntro() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startDelay = 800;
    const loadingDuration = 2500;
    

    let animationFrame: number;
    let startTime: number | null = null;

    const updateProgress = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const percentage = Math.min(
        (elapsed / loadingDuration) * 100,
        100
      );

      setProgress(Math.floor(percentage));

      if (percentage < 100) {
        animationFrame = window.requestAnimationFrame(updateProgress);
      } else {
        window.setTimeout(() => {
          setVisible(false);
        }, 200);
      }
    };

    const delayTimer = window.setTimeout(() => {
      animationFrame = window.requestAnimationFrame(updateProgress);
    }, startDelay);

    return () => {
      window.clearTimeout(delayTimer);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="comercio-intro"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050505]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
          }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <div className="flex w-full max-w-4xl flex-col items-center px-6">

            {/* Company logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full"
            >
              <Image
                src="/images/cil-logo.png"
                alt="Comercio International Limited"
                width={1648}
                height={928}
                priority
                className="h-auto w-full object-contain"
              />
            </motion.div>

            {/* Welcome message */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-3 text-center text-[9px] tracking-[0.4em] text-white/70 md:text-xs"
            >
              ENGINEERED FOR EXCELLENCE
            </motion.p>

            {/* Linear loading bar */}
            <div className="mt-10 h-[2px] w-40 overflow-hidden bg-white/10">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 2.5,
                  delay: 0.8,
                  ease: "easeInOut",
                }}
                className="h-full bg-[#83A52F]"
              />
            </div>

            {/* Loading text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-5 text-[9px] tracking-[0.3em] text-white/50 md:text-[10px]"
            >
              ENVIRONMENT LOADING...
            </motion.p>

            {/* Percentage counter */}
            <p className="mt-2 text-sm font-medium tracking-widest text-[#83A52F] tabular-nums">
              {progress}%
            </p>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
