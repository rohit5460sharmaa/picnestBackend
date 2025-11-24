import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bookmark, Share2, MoreHorizontal, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Pin {
  id: number;
  image: string;
  title: string;
  author: string;
}

interface PinCardProps {
  pin: Pin;
}

const PinCard = ({ pin }: PinCardProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isHovered, setIsHovered] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
    toast({
      title: isSaved ? "Removed from board" : "Saved to board",
      description: isSaved ? "Pin removed from your board" : "Pin saved to your board",
    });
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "Share",
      description: "Sharing functionality coming soon!",
    });
  };

  const handleMore = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "More options",
      description: "More options coming soon!",
    });
  };

  return (
    <div
      className="pinterest-card pin-hover relative group cursor-pointer animate-fade-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/pin/${pin.id}`)}
    >
      <div className="relative overflow-hidden">
        <img
          src={pin.image}
          alt={pin.title}
          className="w-full h-auto object-cover"
          loading="lazy"
        />
        
        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Top Right - Save Button */}
          <div className="absolute top-3 right-3">
            <Button
              size="sm"
              onClick={handleSave}
              className={`pinterest-btn ${isSaved ? "bg-pinterest-black" : ""}`}
            >
              {isSaved ? "Saved" : "Save"}
            </Button>
          </div>

          {/* Bottom Actions */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="flex gap-2">
              <Button
                size="icon"
                variant="ghost"
                className="w-9 h-9 bg-white/90 hover:bg-white rounded-full"
                onClick={handleLike}
              >
                <Heart className={`w-4 h-4 ${isLiked ? "fill-primary text-primary" : "text-foreground"}`} />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="w-9 h-9 bg-white/90 hover:bg-white rounded-full"
                onClick={handleShare}
              >
                <Share2 className="w-4 h-4 text-foreground" />
              </Button>
            </div>

            <Button
              size="icon"
              variant="ghost"
              className="w-9 h-9 bg-white/90 hover:bg-white rounded-full"
              onClick={handleMore}
            >
              <MoreHorizontal className="w-4 h-4 text-foreground" />
            </Button>
          </div>
        </div>
      </div>

      {/* Pin Info */}
      <div className="p-3">
        <h3 className="font-semibold text-sm line-clamp-2 mb-1">{pin.title}</h3>
        <p className="text-xs text-muted-foreground">{pin.author}</p>
      </div>
    </div>
  );
};

export default PinCard;
