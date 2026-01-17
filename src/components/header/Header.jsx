import Hero from "./Hero";
import Navbar from "./Navbar";
import SocialProffs from "./SocialProffs";

export default function Header() {
  return (
    <section className="sectionBg sectionPadd flex flex-col gap-24">
      <Navbar />
      <Hero />
      <SocialProffs />
    </section>
  );
}
