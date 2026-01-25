import { useContext } from "react";
import { ModalContext } from "../../contexts/modalContext.jsx";
import LoginModal from "../LoginModal";

import Hero from "./Hero";
import Navbar from "./Navbar";
import SocialProffs from "./SocialProffs";
import { MobileNavProvider } from "../../contexts/mobileMenuContext.jsx";

export default function Header() {
  const { IsModalOpen } = useContext(ModalContext);
  return (
    <section className="sectionBg">
      <div className="max-w-7xl mx-auto sectionPadd flex flex-col gap-24">
        <MobileNavProvider>
          <Navbar />
        </MobileNavProvider>
        <Hero />

        <SocialProffs />
      </div>
      {IsModalOpen && <LoginModal />}
    </section>
  );
}
