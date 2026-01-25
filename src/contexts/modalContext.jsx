import { createContext, useState } from "react";

export const ModalContext = createContext({
  IsModalOpen: false,
  setIsModalOpen: () => {},
});

export const ModalProvider = ({ children }) => {
  const [IsModalOpen, setIsModalOpen] = useState(false);

  return (
    <ModalContext.Provider value={{ IsModalOpen, setIsModalOpen }}>
      {children}
    </ModalContext.Provider>
  );
};
