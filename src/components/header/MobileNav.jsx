import { XIcon } from "lucide-react";
import NavItems from "./NavItems";
import Actions from "./Actions";
import { useContext } from "react";
import { MobileNavContext } from "../../contexts/mobileMenuContext";

export default function MobileNav() {
  const { setIsMobileNavOpen } = useContext(MobileNavContext);
  return (
    <div className="fixed top-0 right-0 h-dvh w-75 px-8 py-12 bg-primary-1400 flex flex-col justify-between  lg:hidden">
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
    </div>
  );
}
