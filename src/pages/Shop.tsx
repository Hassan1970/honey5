import Navigation from "@/components/Navigation";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import wildflowerHoney from "@/assets/wildflower-honey.jpg";
import cloverHoney from "@/assets/clover-honey.jpg";
import buckwheatHoney from "@/assets/buckwheat-honey.jpg";

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Raw Honey", "Flavored Honey", "Honey Products"];

  // Sample products data - in real app this would come from database
  const products = [
    {
      id: "1",
      name: "Wildflower Raw Honey",
      description: "Pure wildflower honey with complex floral notes and natural sweetness",
      price: 24.99,
      image: wildflowerHoney,
      category: "Raw Honey"
    },
    {
      id: "2",
      name: "Clover Blossom Honey",
      description: "Light and delicate clover honey, perfect for tea and baking",
      price: 19.99,
      image: cloverHoney,
      category: "Raw Honey"
    },
    {
      id: "3",
      name: "Buckwheat Dark Honey",
      description: "Rich, dark buckwheat honey with robust flavor and antioxidants",
      price: 29.99,
      image: buckwheatHoney,
      category: "Raw Honey"
    },
    {
      id: "4",
      name: "Orange Blossom Honey",
      description: "Citrusy and fragrant honey from orange groves",
      price: 26.99,
      image: wildflowerHoney,
      category: "Flavored Honey"
    },
    {
      id: "5",
      name: "Lavender Infused Honey",
      description: "Soothing lavender honey perfect for relaxation and desserts",
      price: 32.99,
      image: cloverHoney,
      category: "Flavored Honey"
    },
    {
      id: "6",
      name: "Cinnamon Spice Honey",
      description: "Warming cinnamon-infused honey for cozy moments",
      price: 28.99,
      image: buckwheatHoney,
      category: "Flavored Honey"
    },
    {
      id: "7",
      name: "Honey Comb",
      description: "Pure honeycomb straight from the hive",
      price: 45.99,
      image: wildflowerHoney,
      category: "Honey Products"
    },
    {
      id: "8",
      name: "Bee Pollen",
      description: "Nutrient-rich bee pollen supplement",
      price: 22.99,
      image: cloverHoney,
      category: "Honey Products"
    },
    {
      id: "9",
      name: "Royal Jelly",
      description: "Premium royal jelly for health and wellness",
      price: 89.99,
      image: buckwheatHoney,
      category: "Honey Products"
    },
    {
      id: "10",
      name: "Acacia Honey",
      description: "Light, clear acacia honey with mild flavor",
      price: 34.99,
      image: wildflowerHoney,
      category: "Raw Honey"
    },
    {
      id: "11",
      name: "Manuka Honey",
      description: "Premium New Zealand Manuka honey with health benefits",
      price: 89.99,
      image: cloverHoney,
      category: "Raw Honey"
    },
    {
      id: "12",
      name: "Tupelo Honey",
      description: "Rare and premium Tupelo honey from Southern USA",
      price: 54.99,
      image: buckwheatHoney,
      category: "Raw Honey"
    }
  ];

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="py-16 bg-gradient-hero">
        <div className="container px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Our Honey Collection
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Discover our carefully curated selection of premium honey varieties
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-border">
        <div className="container px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-gradient-button" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                image={product.image}
                category={product.category}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shop;