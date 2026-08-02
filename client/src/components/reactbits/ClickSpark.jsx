import { useRef, useState, useCallback, useEffect } from 'react';

const ClickSpark = ({
  children,
  className = '',
  sparkColor = '#00daf3',
  sparkCount = 8,
  sparkSize = 10,
  duration = 600,
}) => {
  const containerRef = useRef(null);
  const [sparks, setSparks] = useState([]);
  const idCounter = useRef(0);

  const handleClick = useCallback((e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = idCounter.current++;

    const newSparks = Array.from({ length: sparkCount }, (_, i) => {
      const angle = (360 / sparkCount) * i + (Math.random() * 30 - 15);
      const distance = 30 + Math.random() * 40;
      return {
        id: `${id}-${i}`,
        x,
        y,
        angle,
        distance,
      };
    });

    setSparks((prev) => [...prev, ...newSparks]);

    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => !s.id.startsWith(`${id}-`)));
    }, duration);
  }, [sparkCount, duration]);

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      className={className}
      style={{ position: 'relative', display: 'inline-block' }}
    >
      {children}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          overflow: 'visible',
          zIndex: 50,
        }}
      >
        {sparks.map((spark) => {
          const rad = (spark.angle * Math.PI) / 180;
          const endX = spark.x + Math.cos(rad) * spark.distance;
          const endY = spark.y + Math.sin(rad) * spark.distance;

          return (
            <circle
              key={spark.id}
              cx={spark.x}
              cy={spark.y}
              r={sparkSize / 2}
              fill={sparkColor}
              style={{
                animation: `spark-fly ${duration}ms ease-out forwards`,
                '--end-x': `${endX - spark.x}px`,
                '--end-y': `${endY - spark.y}px`,
              }}
            />
          );
        })}
      </svg>
      <style>{`
        @keyframes spark-fly {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(var(--end-x), var(--end-y)) scale(0);
          }
        }
      `}</style>
    </div>
  );
};

export default ClickSpark;
