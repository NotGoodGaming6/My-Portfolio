import { useRef, useEffect, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';

const SplitText = ({
  text = '',
  className = '',
  delay = 30,
  duration = 0.5,
  ease = 'easeOut',
  splitBy = 'chars',
  from = { opacity: 0, y: 40, filter: 'blur(8px)' },
  to = { opacity: 1, y: 0, filter: 'blur(0px)' },
  threshold = 0.1,
  tag: Tag = 'span',
  onAnimationComplete
}) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: threshold });
  const completedCount = useRef(0);

  const elements = useMemo(() => {
    if (splitBy === 'chars') {
      return text.split('').map((char, i) => ({
        content: char,
        key: `char-${i}`
      }));
    }
    if (splitBy === 'words') {
      return text.split(' ').map((word, i) => ({
        content: word,
        key: `word-${i}`
      }));
    }
    return text.split('\n').map((line, i) => ({
      content: line,
      key: `line-${i}`
    }));
  }, [text, splitBy]);

  const handleComplete = () => {
    completedCount.current++;
    if (completedCount.current === elements.length && onAnimationComplete) {
      onAnimationComplete();
    }
  };

  return (
    <Tag
      ref={containerRef}
      className={className}
      style={{ display: 'inline' }}
    >
      {elements.map((el, index) => (
        <span key={el.key} style={{ display: 'inline-block', whiteSpace: 'pre-wrap' }}>
          <motion.span
            initial={from}
            animate={isInView ? to : from}
            transition={{
              duration,
              delay: (index * delay) / 1000,
              ease,
            }}
            onAnimationComplete={index === elements.length - 1 ? handleComplete : undefined}
            style={{
              display: 'inline-block',
              willChange: 'transform, opacity, filter',
            }}
          >
            {el.content}
          </motion.span>
          {splitBy === 'words' && index < elements.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
};

export default SplitText;
