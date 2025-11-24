import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";

const mockFollowing = [
  { id: 1, name: "Design Studio", username: "designstudio", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100", followers: "45.2K", isFollowing: true },
  { id: 2, name: "Fashion Hub", username: "fashionhub", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100", followers: "32.1K", isFollowing: true },
  { id: 3, name: "Food Blogger", username: "foodie", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100", followers: "28.7K", isFollowing: true },
];

const Following = () => {
  const [following, setFollowing] = useState(mockFollowing);

  const toggleFollow = (id: number) => {
    setFollowing(following.map(user =>
      user.id === id ? { ...user, isFollowing: !user.isFollowing } : user
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold mb-8">Following</h1>

          <div className="space-y-4">
            {following.map((user) => (
              <Card key={user.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={user.image} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-lg">{user.name}</h3>
                        <p className="text-sm text-muted-foreground">@{user.username}</p>
                        <p className="text-sm text-muted-foreground">{user.followers} followers</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="rounded-full"
                      onClick={() => toggleFollow(user.id)}
                    >
                      Following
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

export default Following;
