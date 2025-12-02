import { createContext, useEffect, useState } from "react";

const DarkModeContext = createContext();

export const DarkModeContextProvider = ({ children }) => {
  const [darkMode, setDarkmode] = useState(JSON.parse(localStorage.getItem("darkMode")) || false);

  const toggle = () => {
    setDarkmode(!darkMode);
  };

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return <DarkModeContext.Provider value={{ darkMode, toggle }}>{children}</DarkModeContext.Provider>;
};
export { DarkModeContext };
