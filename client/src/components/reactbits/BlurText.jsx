import { useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';

const BlurText = ({
  text = '',
  className = '',
  delay = 50,
  duration = 0.8,
  blur = 10,
  tag: Tag = 'p',
  splitBy = 'words',
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const elements = useMemo(() => {
    if (splitBy === 'chars') {
      return text.split('').map((char, i) => ({
        content: char,
        key: `c-${i}`
      }));
    }
    return text.split(' ').map((word, i) => ({
      content: word,
      key: `w-${i}`
    }));
  }, [text, splitBy]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ display: 'inline-flex', flexWrap: 'wrap' }}
    >
      {elements.map((el, i) => (
        <span key={el.key} style={{ display: 'inline-block', whiteSpace: 'pre-wrap' }}>
          <motion.span
            initial={{ opacity: 0, filter: `blur(${blur}px)` }}
            animate={isInView ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: `blur(${blur}px)` }}
            transition={{
              duration,
              delay: (i * delay) / 1000,
              ease: 'easeOut',
            }}
            style={{ display: 'inline-block', willChange: 'filter, opacity' }}
          >
            {el.content}
          </motion.span>
          {splitBy === 'words' && i < elements.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
};

export default BlurText;
