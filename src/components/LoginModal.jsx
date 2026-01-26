import { XSquare } from "lucide-react";
import { useContext, useEffect, useRef } from "react";
import { ModalContext } from "../contexts/modalContext";
import { motion } from "motion/react";
import { useOnClickOutside } from "../hooks/useClickOutside";

export default function LoginModal() {
  const { setIsModalOpen } = useContext(ModalContext);
  const modalRef = useRef(null);
  function closeModal() {
    setIsModalOpen(false);
  }
  useOnClickOutside(modalRef, closeModal);

  return (
    <motion.div
      initial={{ opacity: 0, y: 500 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "tween", duration: 0.2 }}
      className="fixed inset-0  bg-primary-600/40 backdrop-blur-sm grid place-items-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          duration: 0.5,
          delay: 0.2,
        }}
        ref={modalRef}
        className="container max-w-xl  rounded-lg grid md:grid-cols-2 grid-cols-1  z-10 shadow-lg  overflow-clip relative "
      >
        <button
          onClick={() => {
            setIsModalOpen(false);
          }}
          className="text-primary-50 cursor-pointer absolute right-2 top-2 hover:scale-110 transition ease-in"
        >
          <XSquare className="size-6" />
        </button>
        {/* left */}
        <div className="bg-primary-1300 text-primary-50 py-8 px-4  flex-col text-center justify-center flex">
          <h1 className="text-xl md:text-3xl  font-bold ">
            Let's Get You signed In{" "}
          </h1>
          <p>No charges, no fees. Get note taking in minutes!</p>
        </div>

        {/* right */}
        <div className="bg-primary-1500 text-primary-50 py-6 flex flex-col gap-4">
          <form action="">
            {/* inputs */}
            <div className="flex flex-col gap-y-4 px-6">
              {/* email */}
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="select-none">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="email"
                  className="rounded-full px-4 py-4 outline-none bg-primary-1000"
                  required
                  autoFocus
                />
              </div>
              {/* password */}
              <div className="flex flex-col gap-1">
                <label htmlFor="password" className="select-none">
                  password
                </label>
                <input
                  type="password"
                  placeholder="password"
                  id="password"
                  className="rounded-full px-4 py-4 outline-none bg-primary-1000"
                  required
                />
              </div>
            </div>
            {/* submit */}
            <div className="grid gap-2 justify-center py-4">
              <div className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  id="terms"
                  className="size-4 border rounded-xs accent-primary-400"
                  required
                />
                <label htmlFor="terms" className="select-none text-sm">
                  I agree to all terms
                </label>
              </div>
              <button
                type="submit"
                className="bg-primary-200 text-primary-1500 px-4 py-4 rounded-full cursor-pointer hover:bg-primary-600 transition ease-in"
              >
                Get Started
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}
