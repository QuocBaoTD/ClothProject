import { createContext, ReactNode, useContext } from "react";
import UseLocalStorageContext from "./localStorageContext";

type DarkModeContextType = {
  isDarkModel: boolean;
  toggleDarkMode: () => void;
};

type DarkModeProvideProps = {
  children: ReactNode;
};

const DarkModeContext = createContext<DarkModeContextType | undefined>(
  undefined
);

function DarkModeProvider({ children }: DarkModeProvideProps) {
  const [isDarkModel, setIsDarkMode] = UseLocalStorageContext({key: 'darkMode', InitialValue: false});

  function toggleDarkMode() {
    setIsDarkMode((preMode) => !preMode);
  }

  return (
    <DarkModeContext.Provider value={{ isDarkModel, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
}

function useDarkMode() {
  const context = useContext(DarkModeContext);

  if (!context) {
    throw new Error("Dark Mode Context was used outside of DarkModeProvider");
  }
  return context;
}

export { DarkModeProvider, useDarkMode };
