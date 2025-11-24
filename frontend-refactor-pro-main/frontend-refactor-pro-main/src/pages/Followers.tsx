import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";

const mockFollowers = [
  { id: 1, name: "Sarah Johnson", username: "sarahj", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100", followers: "1.2K", isFollowing: true },
  { id: 2, name: "Mike Chen", username: "mikechen", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100", followers: "845", isFollowing: false },
  { id: 3, name: "Emma Wilson", username: "emmaw", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100", followers: "2.3K", isFollowing: true },
  { id: 4, name: "Alex Rodriguez", username: "alexr", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100", followers: "567", isFollowing: false },
];

const Followers = () => {
  const [followers, setFollowers] = useState(mockFollowers);

  const toggleFollow = (id: number) => {
    setFollowers(followers.map(follower =>
      follower.id === id ? { ...follower, isFollowing: !follower.isFollowing } : follower
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold mb-8">Followers</h1>

          <div className="space-y-4">
            {followers.map((follower) => (
              <Card key={follower.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={follower.image} />
                        <AvatarFallback>{follower.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-lg">{follower.name}</h3>
                        <p className="text-sm text-muted-foreground">@{follower.username}</p>
                        <p className="text-sm text-muted-foreground">{follower.followers} followers</p>
                      </div>
                    </div>
                    <Button
                      variant={follower.isFollowing ? "outline" : "default"}
                      className={follower.isFollowing ? "rounded-full" : "pinterest-btn"}
                      onClick={() => toggleFollow(follower.id)}
                    >
                      {follower.isFollowing ? "Following" : "Follow"}
                    </Button>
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

export default Followers;
