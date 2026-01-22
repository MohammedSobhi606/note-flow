import React from "react";
import { logos } from "../assets/content";

export default function LogoSection() {
  return (
    <section className="bg-linear-to-b to-primary-1500 from-primary-1300   ">
      <div className="wrapper flex flex-col items-center gap-20 max-w-7xl mx-auto sectionPadd ">
        <p className="text-primary-100 font-light ">
          Organizations powered by{" "}
          <span className="font-bold text-primary-50">NoteFlow</span>
        </p>
        {/* logos */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-20 gap-y-16  grid-rows-2 ">
          {logos.map((item) => (
            <img
              src={item.src}
              key={item.id}
              alt={item.alt}
              className="object-cover max-sm:max-w-36 "
            />
          ))}
        </div>
      </div>
    </section>
  );
}
