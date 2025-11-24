import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import PinCard from "@/components/PinCard";
import { Button } from "@/components/ui/button";

// Mock sponsored pins with Sponsored badge
const mockSponsoredPins = [
  { id: 1, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", title: "Nike Air Max - Limited Edition", author: "Nike", isSponsored: true },
  { id: 2, image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400", title: "IKEA Summer Collection", author: "IKEA", isSponsored: true },
  { id: 3, image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400", title: "Starbucks Holiday Drinks", author: "Starbucks", isSponsored: true },
  { id: 4, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", title: "Apple Watch Series 9", author: "Apple", isSponsored: true },
  { id: 5, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", title: "Sony WH-1000XM5", author: "Sony", isSponsored: true },
  { id: 6, image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400", title: "HelloFresh Meal Kits", author: "HelloFresh", isSponsored: true },
];

const Sponsored = () => {
  const [pins] = useState(mockSponsoredPins);
  const [filter, setFilter] = useState("all");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Sponsored Content</h1>
            <p className="text-muted-foreground">
              Discover products and services from advertisers
            </p>
          </div>

          {/* Campaign Categories */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              className={filter === "all" ? "pinterest-btn" : "rounded-full"}
              onClick={() => setFilter("all")}
            >
              All Ads
            </Button>
            <Button
              variant={filter === "fashion" ? "default" : "outline"}
              className={filter === "fashion" ? "pinterest-btn" : "rounded-full"}
              onClick={() => setFilter("fashion")}
            >
              Fashion
            </Button>
            <Button
              variant={filter === "home" ? "default" : "outline"}
              className={filter === "home" ? "pinterest-btn" : "rounded-full"}
              onClick={() => setFilter("home")}
            >
              Home & Living
            </Button>
            <Button
              variant={filter === "food" ? "default" : "outline"}
              className={filter === "food" ? "pinterest-btn" : "rounded-full"}
              onClick={() => setFilter("food")}
            >
              Food & Drink
            </Button>
            <Button
              variant={filter === "tech" ? "default" : "outline"}
              className={filter === "tech" ? "pinterest-btn" : "rounded-full"}
              onClick={() => setFilter("tech")}
            >
              Technology
            </Button>
          </div>

          {/* Sponsored Pins Grid */}
          <div className="masonry-grid">
            {pins.map((pin) => (
              <div key={pin.id} className="relative">
                <Badge className="absolute top-2 left-2 z-10 bg-background/90 text-foreground">
                  Sponsored
                </Badge>
                <PinCard pin={pin} />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Sponsored;
