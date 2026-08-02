import { useRef, useCallback } from 'react';

const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(0, 255, 170, 0.15)',
  spotlightSize = 400
}) => {
  const divRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    divRef.current.style.setProperty('--mouse-x', `${x}px`);
    divRef.current.style.setProperty('--mouse-y', `${y}px`);
  }, []);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
      style={{
        '--spotlight-color': spotlightColor,
        '--spotlight-size': `${spotlightSize}px`,
      }}
    >
      {children}
    </div>
  );
};

export default SpotlightCard;
