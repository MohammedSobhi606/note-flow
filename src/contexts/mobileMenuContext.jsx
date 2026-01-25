import { createContext, useState } from "react";

const MobileNavContext = createContext({
  IsMobileNavOpen: false,
  setIsMobileNavOpen: () => {},
});

const MobileNavProvider = ({ children }) => {
  const [IsMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <MobileNavContext.Provider value={{ IsMobileNavOpen, setIsMobileNavOpen }}>
      {children}
    </MobileNavContext.Provider>
  );
};

export { MobileNavProvider, MobileNavContext };
