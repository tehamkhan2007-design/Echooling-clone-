import Hero from "../Components/Hero";
import AboutSection from "../Components/AboutSection";
import Academics from "../Components/Academics";
import CampusLife from "../Components/CampusLife";
import PopularCourses from "../Components/PopularCourses";
import StatsCounter from "../Components/StatsCounter";
import UpcomingEvents from "../Components/UpcomingEvents";
import Testimonials from "../Components/Testimonials";
import EchoolingNews from "../Components/EchoolingNews";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <AboutSection />
      <Academics />
      <CampusLife />
      <PopularCourses />
      <StatsCounter />
      <UpcomingEvents />
      <Testimonials />
      <EchoolingNews />
    </div>
  );
}