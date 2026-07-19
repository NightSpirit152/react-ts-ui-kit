import { useEffect, useState } from "react";

/**
 * Возвращает значение, которое обновляется только через `delay` мс
 * после того, как исходное значение перестало меняться.
 * Используется, чтобы не дёргать API на каждое нажатие клавиши в поиске.
 */
export const useDebounce = <T>(value: T, delay = 400): T => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};
