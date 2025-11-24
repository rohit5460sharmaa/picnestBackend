import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import PinCard from "@/components/PinCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import api from "@/api/client"; // ✅ NEW: backend API client
import { useToast } from "@/hooks/use-toast"; // optional but nice for error messages

// Same mock data as fallback if backend fails
const mockPins = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    title: "Modern Minimalist Watch",
    author: "StyleHub",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    title: "Premium Headphones",
    author: "AudioLover",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400",
    title: "Photography Gear",
    author: "PhotoPro",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    title: "Red Sneakers",
    author: "SneakerHead",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=400",
    title: "Cozy Home Decor",
    author: "HomeDesign",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    title: "Portrait Inspiration",
    author: "PortraitArt",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?w=400",
    title: "Travel Goals",
    author: "Wanderlust",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400",
    title: "Summer Vibes",
    author: "BeachLife",
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400",
    title: "Healthy Meals",
    author: "FoodieLife",
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
    title: "Vegan Recipes",
    author: "PlantBased",
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
    title: "Fitness Motivation",
    author: "GymRat",
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=400",
    title: "Fashion Forward",
    author: "StyleIcon",
  },
  {
    id: 13,
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400",
    title: "Coffee Art",
    author: "CaffeineAddict",
  },
  {
    id: 14,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400",
    title: "DIY Crafts",
    author: "CraftyHands",
  },
  {
    id: 15,
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400",
    title: "Tech Gadgets",
    author: "TechGeek",
  },
];

// Type for backend pin (from Spring Boot)
type BackendPin = {
  id: number;
  title: string;
  imageUrl: string;
  ownerUsername?: string;
  // other fields exist but we don't need them for now
};

// Type expected by PinCard
type PinForCard = {
  id: number;
  image: string;
  title: string;
  author: string;
};

const CATEGORIES = [
  "All",
  "Fashion",
  "Home Decor",
  "Food",
  "Travel",
  "Art",
  "Technology",
  "Fitness",
];

const Home = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [pins, setPins] = useState<PinForCard[]>(mockPins); // start with mock as fallback
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch pins whenever category changes
  useEffect(() => {
    const fetchPins = async () => {
      try {
        setLoading(true);

        const endpoint =
          selectedCategory === "All"
            ? "/api/pins"
            : `/api/pins/category/${encodeURIComponent(selectedCategory)}`;

        const res = await api.get<BackendPin[]>(endpoint);

        const mappedPins: PinForCard[] = res.data.map((pin) => ({
          id: pin.id,
          image: pin.imageUrl,
          title: pin.title,
          author: pin.ownerUsername || "PicNest Creator",
        }));

        setPins(mappedPins);
      } catch (error) {
        console.error("Failed to fetch pins, falling back to mock data", error);
        setPins(mockPins);
        toast({
          variant: "destructive",
          title: "Unable to load pins",
          description: "Showing sample pins instead. Please try again later.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchPins();
  }, [selectedCategory, toast]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 pb-8">
        {/* Category Filters */}
        <div className="container mx-auto px-4 mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={category === selectedCategory ? "default" : "outline"}
                className={
                  category === selectedCategory
                    ? "pinterest-btn"
                    : "rounded-full"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        {loading ? (
          <div className="flex justify-center mt-10 text-muted-foreground">
            Loading pins...
          </div>
        ) : (
          <div className="masonry-grid">
            {pins.map((pin) => (
              <PinCard key={pin.id} pin={pin} />
            ))}
          </div>
        )}
      </main>

      {/* Create Button */}
      <button
        onClick={() => navigate("/create-pin")}
        className="fixed bottom-8 right-8 w-14 h-14 bg-primary hover:bg-pinterest-hover rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 z-40"
        aria-label="Create new pin"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
};

export default Home;
