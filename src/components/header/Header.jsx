import Hero from "./Hero";
import Navbar from "./Navbar";
import SocialProffs from "./SocialProffs";

export default function Header() {
  return (
    <section className="sectionBg">
      <div className="container mx-auto sectionPadd flex flex-col gap-24">
        <Navbar />
        <Hero />
        <SocialProffs />
      </div>
    </section>
  );
}
