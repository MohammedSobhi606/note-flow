import FAQ from "./components/FAQ/FAQ";
import Features from "./components/featuresSection/Features";
import Footer from "./components/Footer";
import Header from "./components/header/Header";
import LogoSection from "./components/LogoSection";
import Testimonials from "./components/Testimonials";

export default function App() {
  return (
    <main>
      <Header />
      <LogoSection />
      <Features />
      <FAQ />
      <Testimonials />
      <Footer />
    </main>
  );
}
