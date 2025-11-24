import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Header from "@/components/Header";
import {
  ArrowLeft,
  ExternalLink,
  Share2,
  MoreHorizontal,
  Heart,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import api from "@/api/client"; // ✅ NEW: backend API client

type BackendPin = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  destinationLink?: string;
  ownerUsername?: string;
  // category, sponsored, etc. exist but we don't need them here yet
};

type PinViewModel = {
  id: number;
  image: string;
  title: string;
  description: string;
  author: string;
  authorImage: string;
  website: string;
  saves: number;
};

const PinDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [pin, setPin] = useState<PinViewModel | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch pin from backend
  useEffect(() => {
    if (!id) return;

    const fetchPin = async () => {
      try {
        setLoading(true);
        const res = await api.get<BackendPin>(`/api/pins/${id}`);
        const backendPin = res.data;

        const vm: PinViewModel = {
          id: backendPin.id,
          image: backendPin.imageUrl,
          title: backendPin.title,
          description:
            backendPin.description || "No description provided for this Pin.",
          author: backendPin.ownerUsername || "PicNest Creator",
          // Placeholder avatar + saves until you store those in backend
          authorImage:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
          website: backendPin.destinationLink || "https://example.com",
          saves: 0,
        };

        setPin(vm);
      } catch (error) {
        console.error("Failed to load pin", error);
        toast({
          variant: "destructive",
          title: "Unable to load pin",
          description: "This pin could not be loaded. Please try again.",
        });
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    fetchPin();
  }, [id, navigate, toast]);

  const handleSave = () => {
    setIsSaved(!isSaved);
    toast({
      title: isSaved ? "Removed from board" : "Saved to board",
      description: isSaved
        ? "Pin removed from your board"
        : "Pin saved to your board",
    });
  };

  if (loading || !pin) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20 pb-8">
          <div className="container mx-auto px-4 max-w-6xl">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="mb-4 rounded-full"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="bg-card rounded-3xl shadow-xl p-10 text-center text-muted-foreground">
              Loading pin...
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-4 rounded-full"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="bg-card rounded-3xl shadow-xl overflow-hidden">
            <div className="md:flex">
              {/* Pin Image */}
              <div className="md:w-1/2 relative">
                <img
                  src={pin.image}
                  alt={pin.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Pin Details */}
              <div className="md:w-1/2 p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="rounded-full"
                      onClick={() => setIsLiked(!isLiked)}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isLiked ? "fill-primary text-primary" : ""
                        }`}
                      />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="rounded-full"
                      onClick={() => toast({ title: "Share coming soon!" })}
                    >
                      <Share2 className="w-5 h-5" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="rounded-full"
                    >
                      <MoreHorizontal className="w-5 h-5" />
                    </Button>
                  </div>

                  <Button
                    onClick={handleSave}
                    className={`pinterest-btn ${
                      isSaved ? "bg-pinterest-black" : ""
                    }`}
                  >
                    {isSaved ? "Saved" : "Save"}
                  </Button>
                </div>

                {/* Pin Info */}
                <h1 className="text-3xl font-bold mb-4">{pin.title}</h1>
                <p className="text-muted-foreground mb-6">{pin.description}</p>

                <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={pin.authorImage} />
                      <AvatarFallback>
                        {pin.author.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{pin.author}</p>
                      <p className="text-sm text-muted-foreground">
                        {pin.saves} saves
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" className="rounded-full">
                    Follow
                  </Button>
                </div>

                {/* Source Link */}
                <a
                  href={pin.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary hover:underline mb-6"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit source website
                </a>

                {/* Comments Section */}
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4">Comments</h3>
                  <p className="text-muted-foreground text-center py-8">
                    No comments yet. Be the first to comment!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* More Like This */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">More like this</h2>
            <p className="text-muted-foreground text-center py-8">
              Related pins will appear here
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PinDetail;
