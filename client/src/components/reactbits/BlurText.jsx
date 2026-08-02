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
  const isInView = useInView(ref, { once: true, amount: 0.3, margin: "0px 0px -60px 0px" });

  const words = useMemo(() => {
    if (!text) return [];
    let charIndex = 0;
    return text.split(' ').map((wordStr, wordIdx) => {
      const chars = wordStr.split('').map((char) => {
        const item = {
          char,
          index: charIndex,
          key: `c-${charIndex}`
        };
        charIndex++;
        return item;
      });
      return {
        word: wordStr,
        chars,
        key: `w-${wordIdx}`
      };
    });
  }, [text]);

  return (
    <Tag ref={ref} className={className}>
      {words.map((wordObj, wordIdx) => (
        <span
          key={wordObj.key}
          style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
        >
          {splitBy === 'chars' ? (
            wordObj.chars.map((charObj) => (
              <motion.span
                key={charObj.key}
                initial={{ opacity: 0, filter: `blur(${blur}px)` }}
                animate={isInView ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: `blur(${blur}px)` }}
                transition={{
                  duration,
                  delay: (charObj.index * delay) / 1000,
                  ease: 'easeOut',
                }}
                style={{ display: 'inline-block', willChange: 'filter, opacity' }}
              >
                {charObj.char}
              </motion.span>
            ))
          ) : (
            <motion.span
              initial={{ opacity: 0, filter: `blur(${blur}px)` }}
              animate={isInView ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: `blur(${blur}px)` }}
              transition={{
                duration,
                delay: (wordIdx * delay) / 1000,
                ease: 'easeOut',
              }}
              style={{ display: 'inline-block', willChange: 'filter, opacity' }}
            >
              {wordObj.word}
            </motion.span>
          )}
          {wordIdx < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </Tag>
  );
};

export default BlurText;
