import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-background.jpg";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Health Benefits of Raw Honey: What Science Says",
      excerpt: "Discover the incredible health benefits of raw honey, from its antioxidant properties to its natural antibacterial effects.",
      author: "Sarah Johnson",
      date: "March 15, 2024",
      image: heroImage,
      category: "Health & Wellness"
    },
    {
      id: 2,
      title: "Sustainable Beekeeping: Our Commitment to the Environment",
      excerpt: "Learn about our sustainable beekeeping practices and how we're working to protect bee populations for future generations.",
      author: "Michael Johnson",
      date: "March 10, 2024",
      image: heroImage,
      category: "Sustainability"
    },
    {
      id: 3,
      title: "How to Identify Pure, Quality Honey",
      excerpt: "A comprehensive guide to identifying authentic, high-quality honey and avoiding adulterated products in the market.",
      author: "Emma Rodriguez",
      date: "March 5, 2024",
      image: heroImage,
      category: "Education"
    },
    {
      id: 4,
      title: "Honey Tasting Guide: Understanding Different Flavors",
      excerpt: "Explore the diverse world of honey flavors and learn how to appreciate the subtle differences between varieties.",
      author: "Sarah Johnson",
      date: "February 28, 2024",
      image: heroImage,
      category: "Education"
    },
    {
      id: 5,
      title: "The Journey from Hive to Jar: Our Production Process",
      excerpt: "Take a behind-the-scenes look at how we harvest, process, and package our premium honey products.",
      author: "Michael Johnson",
      date: "February 20, 2024",
      image: heroImage,
      category: "Behind the Scenes"
    },
    {
      id: 6,
      title: "Supporting Local Beekeepers: Community Partnerships",
      excerpt: "Learn about our partnerships with local beekeepers and how we're building a stronger honey community together.",
      author: "Emma Rodriguez",
      date: "February 15, 2024",
      image: heroImage,
      category: "Community"
    }
  ];

  const categories = ["All", "Health & Wellness", "Sustainability", "Education", "Behind the Scenes", "Community"];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="py-16 bg-gradient-hero">
        <div className="container px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Honey Knowledge Hub
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Discover insights about honey, beekeeping, health benefits, and sustainable practices
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16">
        <div className="container px-4">
          <Card className="overflow-hidden bg-gradient-card border border-border/50 shadow-golden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="mb-4">
                  <span className="text-xs font-medium text-honey-amber bg-honey-light/50 px-3 py-1 rounded-full">
                    Featured Post
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">{blogPosts[0].title}</h2>
                <p className="text-muted-foreground mb-6">{blogPosts[0].excerpt}</p>
                <div className="flex items-center text-sm text-muted-foreground mb-6">
                  <User className="w-4 h-4 mr-2" />
                  <span className="mr-4">{blogPosts[0].author}</span>
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{blogPosts[0].date}</span>
                </div>
                <Button className="w-fit bg-gradient-button hover:scale-105 transition-transform">
                  Read More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-secondary/30">
        <div className="container px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Latest Articles</h2>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                size="sm"
                className="hover:bg-secondary transition-colors"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <Card key={post.id} className="overflow-hidden bg-gradient-card border border-border/50 shadow-soft hover:shadow-golden transition-all duration-300 group">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-3">
                    <span className="text-xs font-medium text-honey-amber bg-honey-light/50 px-2 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-xs text-muted-foreground mb-4">
                    <User className="w-3 h-3 mr-1" />
                    <span className="mr-3">{post.author}</span>
                    <Calendar className="w-3 h-3 mr-1" />
                    <span>{post.date}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="p-0 h-auto hover:text-primary">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16">
        <div className="container px-4">
          <Card className="text-center p-12 bg-gradient-card border border-border/50 shadow-soft max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-8">
              Subscribe to our newsletter for the latest honey insights, recipes, and beekeeping tips
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-background"
              />
              <Button className="bg-gradient-button hover:scale-105 transition-transform">
                Subscribe
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Blog;