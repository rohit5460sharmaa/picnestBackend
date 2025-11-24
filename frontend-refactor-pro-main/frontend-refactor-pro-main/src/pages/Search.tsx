import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import PinCard from "@/components/PinCard";
import { Button } from "@/components/ui/button";
import api from "@/api/client"; // ✅ NEW: backend client
import { useToast } from "@/hooks/use-toast"; // ✅ NEW: for error messages

const mockSearchResults = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    title: "Modern Watch",
    author: "StyleHub",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    title: "Headphones",
    author: "AudioLover",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400",
    title: "Camera",
    author: "PhotoPro",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    title: "Sneakers",
    author: "SneakerHead",
  },
];

// Type from backend
type BackendPin = {
  id: number;
  title: string;
  imageUrl: string;
  ownerUsername?: string;
};

// Type expected by PinCard
type PinForCard = {
  id: number;
  image: string;
  title: string;
  author: string;
};

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const { toast } = useToast();

  const [results, setResults] = useState<PinForCard[]>(mockSearchResults);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If no query, don't spam backend
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      try {
        setLoading(true);

        // Only pins are backed by API right now; other filters still reuse same data
        const res = await api.get<BackendPin[]>("/api/search", {
          params: { q: query },
        });

        const mapped: PinForCard[] = res.data.map((pin) => ({
          id: pin.id,
          image: pin.imageUrl,
          title: pin.title,
          author: pin.ownerUsername || "PicNest Creator",
        }));

        setResults(mapped);
      } catch (error) {
        console.error("Search failed, falling back to mock results", error);
        setResults(mockSearchResults);
        toast({
          variant: "destructive",
          title: "Search error",
          description:
            "Unable to fetch live results. Showing sample results instead.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query, toast]);

  // (Optional) if you want filters to affect view later, you can branch on `filter` here.
  const visibleResults = results; // for now, all filters show same pins

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-6">
            Search results for "{query}"
          </h1>

          {/* Filters */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              className={filter === "all" ? "pinterest-btn" : "rounded-full"}
              onClick={() => setFilter("all")}
            >
              All
            </Button>
            <Button
              variant={filter === "pins" ? "default" : "outline"}
              className={filter === "pins" ? "pinterest-btn" : "rounded-full"}
              onClick={() => setFilter("pins")}
            >
              Pins
            </Button>
            <Button
              variant={filter === "boards" ? "default" : "outline"}
              className={filter === "boards" ? "pinterest-btn" : "rounded-full"}
              onClick={() => {
                setFilter("boards");
                toast({ title: "Boards search coming soon!" });
              }}
            >
              Boards
            </Button>
            <Button
              variant={filter === "people" ? "default" : "outline"}
              className={filter === "people" ? "pinterest-btn" : "rounded-full"}
              onClick={() => {
                setFilter("people");
                toast({ title: "People search coming soon!" });
              }}
            >
              People
            </Button>
          </div>

          {/* Results */}
          {loading ? (
            <div className="text-center py-16 text-muted-foreground">
              Loading results...
            </div>
          ) : visibleResults.length > 0 ? (
            <div className="masonry-grid">
              {visibleResults.map((pin) => (
                <PinCard key={pin.id} pin={pin} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground mb-4">
                No results found for "{query}"
              </p>
              <p className="text-sm text-muted-foreground">
                Try different keywords or check your spelling
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Search;
