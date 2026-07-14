import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import MenuMore from "./components/MenuMore";
import Gallery from "./components/Gallery";
import Testimonial from "./components/Testimonial";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <div className="section-divider" />
      <About />
      <div className="section-divider" />
      <Menu />
      <MenuMore />
      <div className="section-divider" />
      <Gallery />
      <Testimonial />
      <Location />
      <Footer />
    </>
  );
}
