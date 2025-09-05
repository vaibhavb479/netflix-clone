import { Card } from "@/components/ui/card";
import birthdayBanner from "@/assets/bb.jpg";

const HeroBanner = () => {
  return (
    <div className="relative w-full h-screen min-h-screen overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${birthdayBanner})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-netflix-darker via-transparent to-transparent" />
      
      {/* Content positioned to avoid header */}
      <div className="absolute inset-0 flex items-end pb-16 px-4 sm:px-8 lg:px-12">
        <div className="max-w-4xl w-full">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground mb-4 sm:mb-6 drop-shadow-lg leading-tight">
            Happy Birthday!
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-netflix-light-gray mb-6 sm:mb-8 drop-shadow-md max-w-2xl">
            A special day for someone special ❤️
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;