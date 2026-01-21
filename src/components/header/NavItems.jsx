import { navigationLinks } from "../../assets/content";

export default function NavItems() {
  const path = window.location.pathname;

  // remove slash (/)
  const actualPath = path.slice(1);
  return (
    <ul className="text-primary-50 flex flex-col  lg:flex-row lg:items-center gap-2.5 font-medium leading-normal">
      {navigationLinks.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className={`hover:text-primary-500 transition-colors duration-200 ease-in ${
            actualPath === item.href && "text-primary-500"
          }`}
        >
          {item.link}
        </a>
      ))}
    </ul>
  );
}
