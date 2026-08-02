import { useRef, useMemo } from 'react';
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
  const isInView = useInView(containerRef, { once: true, amount: threshold, margin: "0px 0px -60px 0px" });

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

  const totalChars = useMemo(() => {
    return words.reduce((acc, w) => acc + w.chars.length, 0);
  }, [words]);

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((wordObj, wordIdx) => (
        <span
          key={wordObj.key}
          style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
        >
          {splitBy === 'chars' ? (
            wordObj.chars.map((charObj) => (
              <motion.span
                key={charObj.key}
                initial={from}
                animate={isInView ? to : from}
                transition={{
                  duration,
                  delay: (charObj.index * delay) / 1000,
                  ease,
                }}
                onAnimationComplete={
                  charObj.index === totalChars - 1 && onAnimationComplete
                    ? onAnimationComplete
                    : undefined
                }
                style={{
                  display: 'inline-block',
                  willChange: 'transform, opacity, filter',
                }}
              >
                {charObj.char}
              </motion.span>
            ))
          ) : (
            <motion.span
              initial={from}
              animate={isInView ? to : from}
              transition={{
                duration,
                delay: (wordIdx * delay) / 1000,
                ease,
              }}
              style={{
                display: 'inline-block',
                willChange: 'transform, opacity, filter',
              }}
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

export default SplitText;
