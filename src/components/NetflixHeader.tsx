import { Cake } from "lucide-react";
import netflixLogo from "@/assets/nl.png";

const NetflixHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-8 py-4 bg-gradient-to-b from-netflix-darker to-transparent">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-8">
          {/* <span className="text-2xl font-bold text-netflix-red tracking-wider">NETFLIX</span> */}
          <img src={netflixLogo} alt="Netflix" className="h-12 w-auto" />
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-foreground hover:text-netflix-light-gray transition-colors text-sm">
              Home
            </a>
            <a href="#" className="text-netflix-light-gray hover:text-foreground transition-colors text-sm">
              TV Shows
            </a>
            <a href="#" className="text-netflix-light-gray hover:text-foreground transition-colors text-sm">
              Movies
            </a>
            <a href="#" className="text-netflix-light-gray hover:text-foreground transition-colors text-sm">
              New & Popular
            </a>
            <a href="#" className="text-netflix-light-gray hover:text-foreground transition-colors text-sm">
              My List
            </a>
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-netflix-red rounded-sm flex items-center justify-center">
            <Cake className="h-5 w-5 text-foreground" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default NetflixHeader;