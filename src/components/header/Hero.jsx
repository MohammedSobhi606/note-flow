import { ArrowRight } from "lucide-react";
import heroImage from "../../assets/graphics/HeroGraphic.webp";
import { motion } from "motion/react";
export default function Hero() {
  return (
    <div className="flex items-center justify-between  gap-6 ">
      {/* left  */}
      <div className="max-w-2xl flex flex-col gap-10">
        <motion.h1
          initial={{
            opacity: 0,
            y: 100,
          }}
          animate={{
            opacity: 1,

            y: 0,
            transition: {
              duration: 0.4,
              ease: "easeOut",
            },
          }}
          className="text-primary-50 font-semibold text-3xl sm:text-6xl  sm:leading-18 tracking-tighter"
        >
          AI-Powered Notes. Organize and Summarize in Seconds
        </motion.h1>
        <p className="text-primary-100 font-light capitalize">
          Let AI organize & summarize your notes, saving you time and boosting
          productivity
        </p>

        <motion.button
          initial={{
            opacity: 0,
            y: 60,
          }}
          animate={{
            opacity: 1,
            y: 0,
            transition: {
              ease: "backInOut",
            },
          }}
          className="px-8 py-4 rounded-full self-start text-primary-50 border border-primary-50 hover:bg-primary-50 hover:text-black bg-primary-800 transition-all ease-in-out duration-200 cursor-pointer flex items-center gap-2 group "
        >
          <span>Get Started</span>
          <ArrowRight className="group-hover:ml-4 transition-all ease-in-out duration-200" />
        </motion.button>
      </div>
      {/* right  = image */}
      <motion.div
        initial={{
          opacity: 0,
          x: 100,
          y: 20,
        }}
        animate={{
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration: 0.4, ease: "easeIn" },
        }}
        className="max-w-lg hidden lg:block"
      >
        <img src={heroImage} alt="hero image" />
      </motion.div>
    </div>
  );
}
