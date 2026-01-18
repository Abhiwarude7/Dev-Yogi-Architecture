import Topbar from "../components/Topbar";
import Navbar from "../components/Navbar";
import HeroCarousel from "../components/HeroCarousel";
import Facts from "../components/Facts";
import Features from "../components/Features";
import About from "../components/About";
import Services from "../components/Services";
import Projects from "../components/Projects";
import Team from "../components/Team";
import Appointment from "../components/Appointment";
import Testimonial from "../components/Testimonial";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Topbar />
      <Navbar />
      <HeroCarousel />
      <Facts />
      <About />
      <Services />
      <Features/>
      <Projects />
      <Team />
      <Appointment />
      <Testimonial />
      <Footer />
    </>
  );
};

export default Home;
