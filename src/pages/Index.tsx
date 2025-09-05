import NetflixHeader from "@/components/NetflixHeader";
import HeroBanner from "@/components/HeroBanner";
import DocumentarySection from "@/components/DocumentarySection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <NetflixHeader />
      
      <main>
        <HeroBanner />
        <DocumentarySection />
      </main>
      
      {/* Footer */}
      <footer className="px-8 py-12 border-t border-border">
        <div className="text-center">
          <p className="text-netflix-light-gray text-sm">
            Made with ❤️ for the most amazing person in the world
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
