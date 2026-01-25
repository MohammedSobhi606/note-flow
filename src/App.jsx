import FAQ from "./components/FAQ/FAQ";
import Features from "./components/featuresSection/Features";
import Footer from "./components/Footer";
import Header from "./components/header/Header";
import LogoSection from "./components/LogoSection";
import Testimonials from "./components/Testimonials";
import { ModalProvider } from "./contexts/modalContext.jsx";

export default function App() {
  return (
    <main className="overflow-hidden">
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
