import { useState, useEffect } from 'react';

function useSetStateWithLogging(initialValue) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    console.log("State changed:", value);
  }, [value]);

  return [value, setValue];
}

export default useSetStateWithLogging;