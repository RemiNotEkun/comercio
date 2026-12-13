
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
      if (startTime === null) startTime = timestamp;

      const elapsed = timestamp - startTime;
      const percentage = Math.min(
        (elapsed / loadingDuration) * 100,
        100
      );

      setProgress(Math.floor(percentage));

      if (percentage < 100) {
        animationFrame = window.requestAnimationFrame(updateProgress);
      } else {
        window.setTimeout(() => setVisible(false), 200);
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
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#171B13]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          {/* Background atmosphere */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#344522_0%,_#20291A_38%,_#171B13_75%)]" />

          {/* Animated olive glow */}
          <motion.div
            className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#83A52F]/15 blur-[120px]"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.35, 0.65, 0.35],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="absolute -bottom-48 -right-32 h-[450px] w-[450px] rounded-full bg-[#83A52F]/10 blur-[120px]"
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.2, 0.45, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Subtle background grid */}
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
              backgroundSize: "70px 70px",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center px-6">

            {/* Company logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full max-w-[650px]"
            >
              <Image
                src="/images/cil-logo.png"
                alt="Comercio International Limited"
                width={1648}
                height={928}
                priority
                className="h-auto w-full object-contain drop-shadow-[0_10px_35px_rgba(0,0,0,0.25)]"
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-3 text-center text-[9px] font-medium tracking-[0.4em] text-white/90 md:text-xs"
            >
              ENGINEERED FOR EXCELLENCE
            </motion.p>

            {/* Loading bar */}
            <div className="mt-12 h-[3px] w-48 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 2.5,
                  delay: 0.8,
                  ease: "easeInOut",
                }}
                className="h-full rounded-full bg-[#A5CA4D] shadow-[0_0_12px_rgba(131,165,47,0.7)]"
              />
            </div>

            {/* Loading text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-6 text-[9px] font-medium tracking-[0.3em] text-white/75 md:text-[10px]"
            >
              ENVIRONMENT LOADING...
            </motion.p>

            {/* Percentage */}
            <p className="mt-3 text-sm font-semibold tracking-widest text-[#B2D66A] tabular-nums">
              {progress}%
            </p>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
