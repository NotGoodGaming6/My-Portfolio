import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ScrollReveal = ({
  children,
  className = '',
  direction = 'up',
  distance = 50,
  duration = 0.6,
  delay = 0,
  once = true,
  threshold = 0.2,
  blur = false,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: threshold, margin: "0px 0px -80px 0px" });

  const directionMap = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
  };

  const initialState = {
    opacity: 0,
    ...directionMap[direction],
    ...(blur ? { filter: 'blur(8px)' } : {}),
  };

  const animateState = {
    opacity: 1,
    x: 0,
    y: 0,
    ...(blur ? { filter: 'blur(0px)' } : {}),
  };

  return (
    <motion.div
      ref={ref}
      initial={initialState}
      animate={isInView ? animateState : initialState}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
