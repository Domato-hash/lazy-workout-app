import { useState, useEffect, useRef, useCallback } from 'react';
import { Vibration } from 'react-native';

export const useTimer = (initialDuration: number = 300) => {
  const [timerSeconds, setTimerSeconds] = useState<number>(initialDuration);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const startTimer = useCallback((): void => {
    if (isTimerActive) {
      stopTimer();
      return;
    }

    setIsTimerActive(true);
    Vibration.vibrate(100);

    intervalRef.current = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          stopTimer();
          Vibration.vibrate([200, 100, 200, 100, 500]);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [isTimerActive]);

  const stopTimer = useCallback((): void => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsTimerActive(false);
  }, []);

  const resetTimer = useCallback((): void => {
    stopTimer();
    setTimerSeconds(initialDuration);
  }, [initialDuration, stopTimer]);

  return {
    timerSeconds,
    isTimerActive,
    startTimer,
    stopTimer,
    resetTimer,
    setTimerSeconds,
  };
};