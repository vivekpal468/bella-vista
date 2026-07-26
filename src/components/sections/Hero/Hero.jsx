import HeroContent from "./HeroContent";
import ReservationCard from "./ReservationCard";
import heroBg from "../../../assets/images/hero/restaurant-hero.png";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6">
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-2">
          <HeroContent />
          <ReservationCard />
        </div>
      </div>
    </section>
  );
};

export default Hero;