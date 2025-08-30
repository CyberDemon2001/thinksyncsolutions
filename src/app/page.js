import Hero from "../components/Hero";
import Services from "../components/Services";
import Team from "../components/Team";
import ContactForm from "../components/ContactForm";
import Stats from "../components/Stats";
import "./globals.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Team />
      <ContactForm />
    </>
  );
}
  