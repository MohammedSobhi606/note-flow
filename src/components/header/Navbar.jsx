import { ActivityIcon } from "lucide-react";
import NavItems from "./NavItems";
import Actions from "./Actions";

export default function Navbar() {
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
      <NavItems />
      <Actions />
    </div>
  );
}
