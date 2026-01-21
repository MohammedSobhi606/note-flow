import { ArrowRight } from "lucide-react";
import heroImage from "../../assets/graphics/HeroGraphic.webp";

export default function Hero() {
  return (
    <div className="flex items-center justify-between  gap-6 overflow-hidden">
      {/* left  */}
      <div className="max-w-2xl flex flex-col gap-10">
        <h1 className="text-primary-50 font-semibold text-4xl md:text-6xl  leading-18 tracking-tighter">
          AI-Powered Notes. Organize and Summarize in Seconds
        </h1>
        <p className="text-primary-100 font-light capitalize">
          Let AI organize & summarize your notes, saving you time and boosting
          productivity
        </p>

        <button className="px-8 py-4 rounded-full self-start text-primary-50 border border-primary-50 hover:bg-primary-50 hover:text-black bg-primary-800 transition-all ease-in-out duration-200 cursor-pointer flex items-center gap-2 group ">
          <span>Get Started</span>
          <ArrowRight className="group-hover:ml-4 transition-all ease-in-out duration-200" />
        </button>
      </div>
      {/* right  = image */}
      <div className="max-w-lg hidden lg:block">
        <img src={heroImage} alt="hero image" />
      </div>
    </div>
  );
}
