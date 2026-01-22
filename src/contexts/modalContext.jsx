import { createContext, useState } from "react";

const ModalContext = createContext({
  IsModalOpen: false,
  setIsModalOpen: () => {},
});

const ModalProvider = ({ children }) => {
  const [IsModalOpen, setIsModalOpen] = useState(false);

  return (
    <ModalContext.Provider value={{ IsModalOpen, setIsModalOpen }}>
      {children}
    </ModalContext.Provider>
  );
};

export { ModalContext, ModalProvider };
