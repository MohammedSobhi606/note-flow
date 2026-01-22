import { ActivityIcon, MenuIcon, XIcon } from "lucide-react";
import NavItems from "./NavItems";
import Actions from "./Actions";
import MobileNav from "./MobileNav";
import { useContext } from "react";
import { MobileNavContext } from "../../contexts/mobileMenuContext";

export default function Navbar() {
  const { setIsMobileNavOpen, IsMobileNavOpen } = useContext(MobileNavContext);
  return (
    <div className="h-16 bg-transparent flex items-center justify-between">
      {/*  LOGO */}
      <a
        href="#"
        className="text-primary-600 flex items-center gap-2 group transition-colors duration-300"
      >
        <ActivityIcon className="text-primary-600 size-8" />
        <h1 className="text-primary-50 text-xl font-bold leading-0 group-hover:text-primary-400 ">
          NoteFlow
        </h1>
      </a>
      {/* NAVS */}
      <div className="hidden lg:block">
        <NavItems />
      </div>
      <div className="hidden lg:block">
        <Actions setIsMobileNavOpen={setIsMobileNavOpen} />
      </div>
      <button
        onClick={() => {
          setIsMobileNavOpen(true);
        }}
        className="cursor-pointer text-primary-50 hover:text-primary-100 hover:scale-105 transition-all ease-in lg:hidden "
      >
        <MenuIcon className="size-8" />
      </button>
      {IsMobileNavOpen && <MobileNav />}
    </div>
  );
}
