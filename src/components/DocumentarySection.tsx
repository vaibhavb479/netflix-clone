import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Heart } from "lucide-react";
import VideoPlayer from "./VideoPlayer";

const DocumentarySection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const handlePlayClick = () => {
    setIsVideoOpen(true);
  };
  return (
    <div className="px-8 py-12">
      <h2 className="text-3xl font-bold text-foreground mb-8">Made Just For You</h2>
      
      <Card className="bg-card border-border hover:bg-netflix-gray/50 transition-all duration-300 hover:shadow-[var(--shadow-netflix)] group">
        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row">
            {/* Documentary Thumbnail */}
            <div className="relative md:w-80 h-48 md:h-auto bg-gradient-to-br from-netflix-red/20 to-netflix-gray/40 flex items-center justify-center">
              <div className="text-center text-foreground">
                {/* <Heart className="h-16 w-16 mx-auto mb-4 text-netflix-red" /> */}
                {/* <p className="text-sm text-netflix-light-gray">Documentary Poster</p> */}
                <img className="text-sm text-netflix-light-gray" src="2.jpg"/>
              </div>
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Button size="lg" className="bg-netflix-red hover:bg-netflix-red/80" onClick={handlePlayClick}>
                  <Play className="h-6 w-6 mr-2" />
                  Watch Now
                </Button>
              </div>
            </div>
            
            {/* Documentary Info */}
            <div className="flex-1 p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-netflix-red px-2 py-1 text-xs font-semibold rounded">NEW</span>
                <span className="text-netflix-light-gray text-sm">2025</span>
                <span className="text-netflix-light-gray text-sm">• Documentary</span>
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-3">
                We Love You: A Friends Documentary
              </h3>
              
              <p className="text-netflix-light-gray mb-4 leading-relaxed">
                 A heartfelt journey through beautiful memories together. From first meeting to all the adventures shared, this is story told through the moments that matter most.
              </p>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Heart className="h-4 w-4 text-netflix-red fill-current" />
                  <span className="text-sm text-netflix-light-gray">100% Match</span>
                </div>
                <span className="text-sm text-netflix-light-gray">Duration: 15 minutes</span>
              </div>
              
              <div className="flex gap-3">
                <Button className="bg-primary hover:bg-primary/80 font-semibold" onClick={handlePlayClick}>
                  <Play className="h-4 w-4 mr-2" />
                  Play
                </Button>
                <Button variant="secondary" className="border-netflix-light-gray/30">
                  <Heart className="h-4 w-4 mr-2" />
                  My List
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <VideoPlayer 
        isOpen={isVideoOpen} 
         onClose={() => setIsVideoOpen(false)}
        youtubeVideoId="dQw4w9WgXcQ"
      />
    </div>
  );
};

export default DocumentarySection;