import { useState, useEffect } from 'react';

export const useTimer = (initialTime: number = 0, interval: number = 1000) => {
  const [time, setTime] = useState<number>(initialTime);
  const [isActive, setIsActive] = useState<boolean>(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive) {
      timer = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, interval);
    } else if (!isActive && time !== 0) {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isActive, interval]);

  const start = () => setIsActive(true);
  const stop = () => setIsActive(false);
  const reset = () => { setTime(initialTime); setIsActive(false); };

  return { time, isActive, start, stop, reset };
};