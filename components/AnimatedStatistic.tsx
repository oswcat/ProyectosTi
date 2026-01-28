
import React, { useState, useEffect, useRef } from 'react';

interface AnimatedStatisticProps {
  target: number;
  label: string;
  suffix?: string;
  duration?: number;
}

// FIX: Add explicit return type to ensure correct type inference for the returned tuple.
const useIntersectionObserver = (options: IntersectionObserverInit): [React.Dispatch<React.SetStateAction<HTMLElement | null>>, IntersectionObserverEntry | undefined] => {
  const [entry, setEntry] = useState<IntersectionObserverEntry>();
  const [node, setNode] = useState<HTMLElement | null>(null);

  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (observer.current) observer.current.disconnect();

    observer.current = new window.IntersectionObserver(([entry]) => setEntry(entry), options);

    const { current: currentObserver } = observer;

    if (node) currentObserver.observe(node);

    return () => currentObserver.disconnect();
  }, [node, options]);

  return [setNode, entry];
};


const AnimatedStatistic: React.FC<AnimatedStatisticProps> = ({ target, label, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [setNode, entry] = useIntersectionObserver({ threshold: 0.1 });
  const hasAnimated = useRef(false);
  
  const isVisible = entry?.isIntersecting;

  useEffect(() => {
    if (isVisible && !hasAnimated.current) {
      hasAnimated.current = true;
      let start = 0;
      const end = target;
      if (start === end) return;

      const incrementTime = (duration / end);
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);
      
      return () => clearInterval(timer);
    }
  }, [isVisible, target, duration]);

  return (
    <div ref={setNode as any} className="flex flex-col items-center">
      <p className="text-4xl md:text-5xl font-bold text-secondary">
        {count}{suffix}
      </p>
      <p className="mt-2 text-sm md:text-base text-text-secondary uppercase tracking-wider">{label}</p>
    </div>
  );
};

export default AnimatedStatistic;