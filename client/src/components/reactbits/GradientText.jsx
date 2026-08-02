import { useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';

const GradientText = ({
  text = '',
  className = '',
  colors = ['#00daf3', '#00ff88', '#00daf3'],
  animationSpeed = 4,
  tag: Tag = 'span',
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const gradientStyle = useMemo(() => ({
    backgroundImage: `linear-gradient(90deg, ${colors.join(', ')})`,
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    display: 'inline-block',
    animation: isInView ? `gradient-flow ${animationSpeed}s linear infinite` : 'none',
  }), [colors, animationSpeed, isInView]);

  return (
    <>
      <style>{`
        @keyframes gradient-flow {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
      <Tag ref={ref} className={className} style={gradientStyle}>
        {text}
      </Tag>
    </>
  );
};

export default GradientText;
