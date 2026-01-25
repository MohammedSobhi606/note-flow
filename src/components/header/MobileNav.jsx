import { XIcon } from "lucide-react";
import NavItems from "./NavItems";
import Actions from "./Actions";
import { useContext } from "react";
import { MobileNavContext } from "../../contexts/MobileMenuContext";
import { motion } from "motion/react";
export default function MobileNav() {
  const { setIsMobileNavOpen, IsMobileNavOpen } = useContext(MobileNavContext);
  return (
    <motion.div
      initial={{ x: 400 }}
      animate={IsMobileNavOpen ? { x: 0 } : { x: 400 }}
      transition={{
        ease: "backInOut",
        duration: 0.4,
      }}
      className="fixed top-0 right-0 h-dvh w-75 px-8 py-12 bg-primary-1400 flex flex-col justify-between  lg:hidden"
    >
      <button
        onClick={() => {
          setIsMobileNavOpen(false);
        }}
        className="text-primary-50 cursor-pointer hover:text-primary-200 w-fit"
      >
        <XIcon className="size-8 " />
      </button>
      <NavItems />
      <Actions />
    </motion.div>
  );
}
