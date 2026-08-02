import { useRef, useState, useCallback } from 'react';

const Magnet = ({
  children,
  className = '',
  strength = 0.3,
  range = 200,
}) => {
  const ref = useRef(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    const distance = Math.sqrt(distX * distX + distY * distY);

    if (distance < range) {
      const pull = (1 - distance / range) * strength;
      setTransform({
        x: distX * pull,
        y: distY * pull,
      });
    }
  }, [strength, range]);

  const handleMouseLeave = useCallback(() => {
    setTransform({ x: 0, y: 0 });
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        display: 'inline-block',
        transform: `translate(${transform.x}px, ${transform.y}px)`,
        transition: transform.x === 0 && transform.y === 0 
          ? 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)' 
          : 'transform 0.15s ease-out',
      }}
    >
      {children}
    </div>
  );
};

export default Magnet;
