import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Award, Truck, Shield, Heart } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "100% pure, raw honey with no additives or processing"
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Free shipping on orders over $50 with quick delivery"
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "30-day money-back guarantee on all products"
    },
    {
      icon: Heart,
      title: "Supporting Local",
      description: "Partnering with local beekeepers and sustainable practices"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      
      {/* Features Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Why Choose Our Honey?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center p-6 bg-gradient-card border border-border/50 shadow-soft hover:shadow-golden transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Taste Nature's Sweetness?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore our premium honey collection and discover the difference that quality makes.
          </p>
          <Button asChild size="lg" className="bg-gradient-button hover:scale-105 transition-transform shadow-golden">
            <Link to="/shop">Start Shopping</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;