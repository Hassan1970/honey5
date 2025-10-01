import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-background.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent"></div>
      </div>
      
      {/* Content */}
      <div className="container relative z-10 px-4">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Pure, Natural
            <span className="block bg-gradient-hero bg-clip-text text-transparent">
              Golden Honey
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Discover our premium collection of raw, unfiltered honey sourced from local beekeepers. 
            Each jar is crafted with love and dedication to bring you nature's sweetest gift.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild variant="default" size="lg" className="bg-gradient-button hover:scale-105 transition-transform shadow-golden">
              <Link to="/shop">Shop Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="hover:bg-secondary transition-colors">
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;