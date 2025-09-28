import Image from "next/image";
import Navbar from "@/components/Navbar"
import Services from "@/components/Services"
import Hero from "@/components/Hero"
import Reviews from "@/components/Reviews"
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services/>
      <Reviews />
      <Contact />
      <Footer />
    </>
  );
}
