import NavBar from "@/components/navbar/NavBar";
import Hero from "@/components/hero/Hero";
import Services from "@/components/services/Serviecs";
import Projects from "@/components/projects/Projects";
import Contact from "@/components/contact/Contact";

export default function App() {
  return (
    <div>
        <NavBar />
        <Hero />
        <Services />
        <Projects />
        <Contact />
    </div>
  );
}
