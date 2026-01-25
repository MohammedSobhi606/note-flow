import { useContext } from "react";
import { ModalContext } from "../../contexts/ModalContext.jsx";
import LoginModal from "../LoginModal";
import { MobileNavContext } from "../../contexts/MobileMenuContext.jsx";

export default function Actions() {
  const { IsModalOpen, setIsModalOpen } = useContext(ModalContext);
  const { setIsMobileNavOpen } = useContext(MobileNavContext);
  return (
    <div className="flex flex-col lg:flex-row w-full  items-center gap-2">
      <button className="px-8 py-4 rounded-full  text-primary-50 border border-primary-50 hover:bg-primary-600 transition-colors ease-in-out cursor-pointer  w-full">
        Login
      </button>
      <button
        onClick={() => {
          setIsModalOpen(true);
          setIsMobileNavOpen(false);
        }}
        className="px-8 py-4 rounded-full  text-primary-50 border border-primary-50 hover:bg-primary-50 hover:text-black bg-primary-600 transition-colors ease-in-out cursor-pointer w-full text-nowrap"
      >
        Get Started
      </button>
    </div>
  );
}
