
import FeaturedCourses from "@/components/FeaturedCourses";
import HeroSection from "@/components/HeroSection";
import BelowFeaturedCourse from "@/components/BelowFeaturedCourse"
import MovingCard from "@/components/MovingCard";
import UppcomingWebinar from "@/components/UppcomingWebinar";
import Instructor from "@/components/Instructor";
import Footer from "@/components/Footer";


export default function Home() {
  return (
   <main className="min-h-screen  antialiased bg-grid-white/[0.02]">
          <HeroSection/>
          <FeaturedCourses/>
          <BelowFeaturedCourse />
          <MovingCard />
          <UppcomingWebinar />
          <Instructor />
          <Footer />
    </main>
  );
}
