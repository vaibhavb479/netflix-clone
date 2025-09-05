// import { useState, useRef, useEffect } from "react";
// import birthdayVideoThumbnail from "@/assets/3.jpg";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import { X, ArrowLeft } from "lucide-react";

interface VideoPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  youtubeVideoId?: string;
}

const VideoPlayer = ({ isOpen, onClose, youtubeVideoId = "dQw4w9WgXcQ" }: VideoPlayerProps) => {

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl w-full p-0 bg-netflix-darker border-netflix-gray max-h-[90vh] overflow-y-auto">
        <div className="relative">
          {/* Back button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 left-4 z-10 bg-netflix-darker/80 hover:bg-netflix-gray"
            onClick={onClose}
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>

          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-10 bg-netflix-darker/80 hover:bg-netflix-gray"
            onClick={onClose}
          >
            <X className="h-6 w-6" />
          </Button>

          {/* YouTube Video container */}
          <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/pKKwPEU40GE?si=ORbf7edfQHVorbgN`}
              title="We Love You: A Friends Documentary"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
</div>
          {/* Video info */}
          <div className="p-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              We Love You: A Friends Documentary
            </h2>
            <p className="text-netflix-light-gray mb-4">
              A heartfelt journey through beautiful memories together. Every moment captured with love.
            </p>
            <div className="flex items-center gap-4 text-sm text-netflix-light-gray">
              <span>2025</span>
              <span>•</span>
              <span>Documentary</span>
              <span>•</span>
              <span>15 minutes</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoPlayer;