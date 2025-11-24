import { useState } from "react";
import Header from "@/components/Header";
import PinCard from "@/components/PinCard";
import { Button } from "@/components/ui/button";

const categories = [
  { id: "all", name: "All", pins: 15 },
  { id: "fashion", name: "Fashion", pins: 12 },
  { id: "home", name: "Home Decor", pins: 10 },
  { id: "food", name: "Food & Drink", pins: 14 },
  { id: "travel", name: "Travel", pins: 9 },
  { id: "fitness", name: "Fitness", pins: 8 },
  { id: "art", name: "Art", pins: 11 },
  { id: "tech", name: "Technology", pins: 7 },
];

const mockExplorePins = [
  { id: 1, image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400", title: "Mountain Adventure", author: "TravelBug" },
  { id: 2, image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400", title: "Street Fashion", author: "StyleIcon" },
  { id: 3, image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400", title: "Minimal Workspace", author: "DesignLover" },
  { id: 4, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400", title: "Healthy Bowl", author: "FoodieLife" },
  { id: 5, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400", title: "Yoga Flow", author: "FitLife" },
  { id: 6, image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=400", title: "Abstract Art", author: "ArtisticSoul" },
];

const Explore = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [pins] = useState(mockExplorePins);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-6">Explore Ideas</h1>

          {/* Category Pills */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={selectedCategory === category.id ? "pinterest-btn" : "rounded-full"}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* Trending Topics */}
          <div className="mb-8 p-6 bg-secondary rounded-2xl">
            <h2 className="text-xl font-bold mb-4">Trending Now</h2>
            <div className="flex flex-wrap gap-2">
              {["Minimalist Design", "Summer Fashion", "Healthy Recipes", "Home Office", "Travel Photography"].map((topic) => (
                <Button key={topic} variant="outline" className="rounded-full">
                  {topic}
                </Button>
              ))}
            </div>
          </div>

          {/* Pins Grid */}
          <div className="masonry-grid">
            {pins.map((pin) => (
              <PinCard key={pin.id} pin={pin} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Explore;
