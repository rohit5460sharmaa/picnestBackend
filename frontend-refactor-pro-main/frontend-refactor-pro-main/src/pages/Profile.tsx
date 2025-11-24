import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import PinCard from "@/components/PinCard";
import { Settings, Share2 } from "lucide-react";

const mockPins = [
  { id: 1, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", title: "Modern Watch", author: "You" },
  { id: 2, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", title: "Headphones", author: "You" },
  { id: 3, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400", title: "Camera Gear", author: "You" },
];

const Profile = () => {
  const [activeTab, setActiveTab] = useState("created");
  const userEmail = localStorage.getItem("userEmail") || "user@example.com";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Profile Header */}
          <div className="text-center mb-8">
            <Avatar className="w-32 h-32 mx-auto mb-4">
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <h1 className="text-4xl font-bold mb-2">@{userEmail.split("@")[0]}</h1>
            <p className="text-muted-foreground mb-4">{userEmail}</p>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="text-center">
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Following</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">24</p>
                <p className="text-sm text-muted-foreground">Followers</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Button variant="outline" className="rounded-full">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" className="rounded-full">
                <Settings className="w-4 h-4 mr-2" />
                Edit profile
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full justify-center mb-8">
              <TabsTrigger value="created" className="rounded-full">Created</TabsTrigger>
              <TabsTrigger value="saved" className="rounded-full">Saved</TabsTrigger>
            </TabsList>
            
            <TabsContent value="created">
              <div className="masonry-grid">
                {mockPins.map((pin) => (
                  <PinCard key={pin.id} pin={pin} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="saved">
              <div className="text-center py-16">
                <p className="text-muted-foreground mb-4">Nothing saved yet</p>
                <p className="text-sm text-muted-foreground">
                  Start exploring to find ideas to save
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Profile;
