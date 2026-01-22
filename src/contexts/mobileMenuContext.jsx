import { createContext, useState } from "react";

const MobileNavContext = createContext({
  setIsMobileNavOpen: false,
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

export { MobileNavContext, MobileNavProvider };
