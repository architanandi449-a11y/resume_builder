import { useRef } from "react";
import Hero from "./components/Hero";
import Features from "./components/Features";
import GeneratorForm from "./components/GeneratorForm";
import Footer from "./components/Footer";

export default function App() {
  const generatorRef = useRef(null);

  const scrollToGenerator = () => {
    generatorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-textured">
      <Hero onStart={scrollToGenerator} />
      <GeneratorForm ref={generatorRef} />
      <Features />
      <Footer />
    </div>
  );
}
