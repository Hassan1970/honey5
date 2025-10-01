import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const ProductCard = ({ id, name, description, price, image, category }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden bg-gradient-card border border-border/50 shadow-soft hover:shadow-golden transition-all duration-300 hover:scale-105">
      <div className="aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <div className="mb-2">
          <span className="text-xs font-medium text-honey-amber bg-honey-light/50 px-2 py-1 rounded-full">
            {category}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">{name}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">${price.toFixed(2)}</span>
          <Button 
            size="sm" 
            className="bg-gradient-button hover:scale-105 transition-transform shadow-soft"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;