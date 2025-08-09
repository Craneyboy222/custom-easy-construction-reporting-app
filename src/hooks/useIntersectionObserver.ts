import { useState, useEffect, RefObject } from 'react';

interface IntersectionObserverHookArgs {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
}

export const useIntersectionObserver = (
  elementRef: RefObject<Element>,
  { root = null, rootMargin = '0px', threshold = 0 }: IntersectionObserverHookArgs
) => {
  const [isIntersecting, setIsIntersecting] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { root, rootMargin, threshold }
    );

    const element = elementRef.current;
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [elementRef, root, rootMargin, threshold]);

  return isIntersecting;
};