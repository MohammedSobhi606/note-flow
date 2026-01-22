import FAQ from "./components/FAQ/FAQ";
import Features from "./components/featuresSection/Features";
import Footer from "./components/Footer";
import Header from "./components/header/Header";
import LoginModal from "./components/LoginModal";
import LogoSection from "./components/LogoSection";
import Testimonials from "./components/Testimonials";
import { ModalProvider } from "./contexts/ModalContext";

export default function App() {
  return (
    <main>
      <ModalProvider>
        <Header />
      </ModalProvider>
      <LogoSection />
      <Features />
      <FAQ />
      <Testimonials />
      <Footer />
    </main>
  );
}
