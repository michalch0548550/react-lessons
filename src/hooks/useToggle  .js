import { useState, useEffect } from "react";

function useToggle() {
  const [value, setValue] = useState(false);

  const toggle = () => {
    setValue(prev => !prev);
  }

  useEffect(() => {
    console.log("Toggle changed:", value);
  }, [value]);

  return [value, toggle];
}

export default useToggle;