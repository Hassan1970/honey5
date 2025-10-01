import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import heroImage from "@/assets/hero-background.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="py-16 bg-gradient-hero">
        <div className="container px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            About Golden Honey Co.
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Committed to bringing you the finest honey while supporting sustainable beekeeping
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2010 by passionate beekeepers Sarah and Michael Johnson, Golden Honey Co. 
                  began as a small family operation with just a few hives in the countryside. What started 
                  as a hobby quickly grew into a mission to share the incredible flavors and health benefits 
                  of pure, raw honey with the world.
                </p>
                <p>
                  Today, we work with over 50 local beekeepers across the region, maintaining the highest 
                  standards of quality and sustainability. Every jar of our honey tells a story of 
                  dedication, craftsmanship, and respect for nature.
                </p>
                <p>
                  We believe in transparency, quality, and supporting our local communities. When you 
                  choose Golden Honey Co., you're not just buying honey – you're supporting sustainable 
                  agriculture and helping preserve bee populations for future generations.
                </p>
              </div>
            </div>
            <div className="lg:order-first">
              <img
                src={heroImage}
                alt="Beekeeping operation"
                className="w-full h-96 object-cover rounded-lg shadow-golden"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8 bg-gradient-card border border-border/50 shadow-soft">
              <h3 className="text-xl font-semibold text-foreground mb-4">Sustainability</h3>
              <p className="text-muted-foreground">
                We practice sustainable beekeeping methods that protect bee populations and 
                preserve their natural habitats for future generations.
              </p>
            </Card>
            <Card className="text-center p-8 bg-gradient-card border border-border/50 shadow-soft">
              <h3 className="text-xl font-semibold text-foreground mb-4">Quality</h3>
              <p className="text-muted-foreground">
                Our honey is raw, unfiltered, and never heated, preserving all the natural 
                enzymes, vitamins, and flavors that make honey so special.
              </p>
            </Card>
            <Card className="text-center p-8 bg-gradient-card border border-border/50 shadow-soft">
              <h3 className="text-xl font-semibold text-foreground mb-4">Community</h3>
              <p className="text-muted-foreground">
                We support local beekeepers and communities, creating partnerships that 
                benefit everyone involved in the honey-making process.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center p-6 bg-gradient-card border border-border/50 shadow-soft">
              <div className="w-24 h-24 bg-honey-light rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👩‍🌾</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Sarah Johnson</h3>
              <p className="text-sm text-honey-amber mb-2">Co-Founder & Head Beekeeper</p>
              <p className="text-sm text-muted-foreground">
                Master beekeeper with 15+ years of experience in sustainable honey production.
              </p>
            </Card>
            <Card className="text-center p-6 bg-gradient-card border border-border/50 shadow-soft">
              <div className="w-24 h-24 bg-honey-light rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👨‍🌾</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Michael Johnson</h3>
              <p className="text-sm text-honey-amber mb-2">Co-Founder & Quality Manager</p>
              <p className="text-sm text-muted-foreground">
                Ensures every batch meets our strict quality standards and taste requirements.
              </p>
            </Card>
            <Card className="text-center p-6 bg-gradient-card border border-border/50 shadow-soft">
              <div className="w-24 h-24 bg-honey-light rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👩‍💼</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Emma Rodriguez</h3>
              <p className="text-sm text-honey-amber mb-2">Customer Experience Manager</p>
              <p className="text-sm text-muted-foreground">
                Dedicated to ensuring every customer has an exceptional experience with our products.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;