import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";
import { BAR_SECONDS } from "./vote-buttons";

export default function Result({ value }: { value: number }) {
    const progress = useMotionValue(0);
    const decimals = String(value).split(".")[1]?.length ?? 0;
    const width = useTransform(progress, (v) => `${v}%`);
    const label = useTransform(progress, (v) => `${v.toFixed(decimals)}%`);
  
    useEffect(() => {
      const controls = animate(progress, value, { duration: BAR_SECONDS, ease: "easeOut" });
      return () => controls.stop();
    }, [progress, value]);
  
    return (
      <>
        <motion.div className="bar" style={{ width }} aria-hidden />
        <motion.span className="blend" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {label}
        </motion.span>
      </>
    );
  }