import React, { useState, useEffect } from 'react';

const DecryptText = ({ text, speed = 40, delay = 0 }) => {
  const [displayText, setDisplayText] = useState('');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz01233456789@#$%&?_';

  useEffect(() => {
    let timer;
    let iteration = 0;
    
    const timeout = setTimeout(() => {
      timer = setInterval(() => {
        setDisplayText(
          text
            .split('')
            .map((char, index) => {
              if (char === ' ') return ' ';
              if (index < iteration) {
                return text[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        if (iteration >= text.length) {
          clearInterval(timer);
        }
        
        iteration += 1 / 3;
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(timer);
    };
  }, [text, speed, delay]);

  return <span>{displayText}</span>;
};

export default DecryptText;
