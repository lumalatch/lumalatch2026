import React, { useRef, useEffect, useState } from 'react';

interface ScrollContainerProps {
  children: (props: { velocity: number; progress: number }) => React.ReactNode;
}

export const ScrollContainer: React.FC<ScrollContainerProps> = ({ children }) => {
  const scrollTarget = useRef<number>(0);
  const scrollCurrent = useRef<number>(0);
  const lastScrollPosition = useRef<number>(0);
  
  const [state, setState] = useState({ velocity: 0, progress: 0 });

  useEffect(() => {
    const handleScroll = () => {
      scrollTarget.current = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    let animationFrameId: number;
    
    // Smooth frame interpolation loop modeling stress-strain curves
    const updateTicker = () => {
      // Lerp tracking matching dampening profile from motion-architecture.json (0.12)
      const lerpFactor = 0.12;
      scrollCurrent.current += (scrollTarget.current - scrollCurrent.current) * lerpFactor;

      // Calculate localized instantaneous shift thresholds
      const instantaneousVelocity = scrollCurrent.current - lastScrollPosition.current;
      lastScrollPosition.current = scrollCurrent.current;

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const normalizedProgress = totalHeight > 0 ? Math.min(1, Math.max(0, scrollCurrent.current / totalHeight)) : 0;

      setState({
        velocity: Math.abs(instantaneousVelocity),
        progress: normalizedProgress
      });

      animationFrameId = requestAnimationFrame(updateTicker);
    };

    animationFrameId = requestAnimationFrame(updateTicker);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div style={{ width: '100%', minHeight: '400vh', position: 'relative' }}>
      {children({ velocity: state.velocity, progress: state.progress })}
    </div>
  );
};