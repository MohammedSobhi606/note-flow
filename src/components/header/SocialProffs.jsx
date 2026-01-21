import { reviews } from "../../assets/content";

export default function SocialProffs() {
  return (
    <div className="flex items-center gap-4 flex-wrap ">
      {/* photos */}
      <ul className="flex items-center group pl-4">
        {reviews.map((item) => (
          <img
            className="size-12 rounded-full border-primary-100 -ml-2 border group-hover:ml-1 transition-all ease-in-out cursor-pointer hover:scale-150 hover:-translate-y-4"
            src={item.src}
            key={item.id}
            alt={item.alt}
          />
        ))}
      </ul>
      {/* text */}
      <p className="text-primary-100 font-light capitalize">
        Trusted by <span className="text-primary-700">12,653+</span>{" "}
        productivity junkies
      </p>
    </div>
  );
}
