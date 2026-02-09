import { useEffect, useState } from "react";

function useTimer(initialCount = 0, interval = 1000) {
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    const timerId = setInterval(() => {
      setCount(prev => prev + 1);
    }, interval);

    return () => clearInterval(timerId);
  }, [interval]);

  return count;
}

export default useTimer;