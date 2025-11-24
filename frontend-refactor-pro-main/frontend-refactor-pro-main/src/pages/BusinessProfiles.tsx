import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import { ExternalLink } from "lucide-react";

const mockBusinessProfiles = [
  {
    id: 1,
    name: "Nike",
    username: "nike",
    logo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100",
    description: "Just Do It. Inspiring athletes around the world.",
    followers: "12.5M",
    website: "https://nike.com",
    isFollowing: false,
    showcases: ["New Arrivals", "Summer Collection", "Athletic Wear"]
  },
  {
    id: 2,
    name: "IKEA",
    username: "ikea",
    logo: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=100",
    description: "Furniture and home accessories for better everyday life.",
    followers: "8.3M",
    website: "https://ikea.com",
    isFollowing: true,
    showcases: ["Home Office", "Living Room", "Kitchen Ideas"]
  },
  {
    id: 3,
    name: "Starbucks",
    username: "starbucks",
    logo: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=100",
    description: "More than coffee. Inspiring moments every day.",
    followers: "11.2M",
    website: "https://starbucks.com",
    isFollowing: false,
    showcases: ["Seasonal Drinks", "Coffee Recipes", "Store Design"]
  },
];

const BusinessProfiles = () => {
  const [profiles, setProfiles] = useState(mockBusinessProfiles);

  const toggleFollow = (id: number) => {
    setProfiles(profiles.map(profile =>
      profile.id === id ? { ...profile, isFollowing: !profile.isFollowing } : profile
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Business Profiles</h1>
            <p className="text-muted-foreground">
              Discover products, services, and content from brands
            </p>
          </div>

          <div className="space-y-6">
            {profiles.map((profile) => (
              <Card key={profile.id} className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start gap-6 mb-4">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src={profile.logo} />
                      <AvatarFallback>{profile.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h2 className="text-2xl font-bold">{profile.name}</h2>
                        <Badge variant="secondary">Business</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">@{profile.username}</p>
                      <p className="text-sm text-muted-foreground mb-3">{profile.followers} followers</p>
                      <p className="mb-4">{profile.description}</p>
                      <a
                        href={profile.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:underline text-sm mb-4"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Visit website
                      </a>
                      <div className="flex gap-2 mt-4">
                        <Button
                          variant={profile.isFollowing ? "outline" : "default"}
                          className={profile.isFollowing ? "rounded-full" : "pinterest-btn"}
                          onClick={() => toggleFollow(profile.id)}
                        >
                          {profile.isFollowing ? "Following" : "Follow"}
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Showcases */}
                  <div className="border-t border-border pt-4">
                    <h3 className="font-semibold mb-3">Showcases</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.showcases.map((showcase, index) => (
                        <Badge key={index} variant="outline" className="cursor-pointer hover:bg-secondary">
                          {showcase}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default BusinessProfiles;
