import { ActivityIcon } from "lucide-react";
import React from "react";
import { footerCols } from "../assets/content";
import { motion } from "motion/react";
export default function Footer() {
  const animateLinks = {
    initial: {
      y: 20,
      x: 20,
      opacity: 0,
    },
    animate: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: "tween",
        ease: "easeIn",
      },
    },
  };
  return (
    <footer className="bg-linear-to-b from-primary-1500 to-primary-1300  ">
      <div className="wrapper grid lg:grid-cols-3 gap-8   max-w-7xl mx-auto sectionPadd">
        {/* logo */}
        <div className="lg:col-span-1">
          <a
            href="#"
            className="text-primary-600 flex items-center gap-2 group transition-colors duration-300 w-fit"
          >
            <ActivityIcon className="text-primary-600 size-8" />
            <h1 className="text-primary-50 text-xl font-bold leading-0 group-hover:text-primary-400 ">
              NoteFlow
            </h1>
          </a>
        </div>
        <motion.div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-8  text-primary-50 ">
          {footerCols.map((item) => (
            <motion.ul
              key={item.id}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.1 }}
              className="grid space-y-2 w-fit "
            >
              <a
                href="#"
                className="font-semibold mb-6 text-xl hover:text-primary-300 "
              >
                {item.category}
              </a>
              {item.links.map((link) => (
                <motion.li
                  key={link}
                  variants={animateLinks}
                  className="text-lg"
                >
                  {" "}
                  <a href="#" className="hover:text-primary-300 ">
                    {link}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          ))}
        </motion.div>
      </div>
    </footer>
  );
}
