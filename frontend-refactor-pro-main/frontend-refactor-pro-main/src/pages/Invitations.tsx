import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import { useToast } from "@/hooks/use-toast";

const mockInvitations = [
  {
    id: 1,
    type: "board",
    from: "Sarah Johnson",
    fromImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    boardName: "Wedding Planning Ideas",
    message: "invited you to collaborate on",
    time: "2 hours ago"
  },
  {
    id: 2,
    type: "connection",
    from: "Mike Chen",
    fromImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    message: "wants to connect with you",
    time: "1 day ago"
  },
  {
    id: 3,
    type: "board",
    from: "Emma Wilson",
    fromImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    boardName: "Home Decor Projects",
    message: "invited you to collaborate on",
    time: "3 days ago"
  },
];

const Invitations = () => {
  const { toast } = useToast();
  const [invitations, setInvitations] = useState(mockInvitations);

  const handleAccept = (id: number) => {
    setInvitations(invitations.filter(inv => inv.id !== id));
    toast({
      title: "Invitation Accepted",
      description: "You are now a collaborator!",
    });
  };

  const handleDecline = (id: number) => {
    setInvitations(invitations.filter(inv => inv.id !== id));
    toast({
      title: "Invitation Declined",
      description: "The invitation has been removed.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold mb-8">Invitations</h1>

          {invitations.length > 0 ? (
            <div className="space-y-4">
              {invitations.map((invitation) => (
                <Card key={invitation.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={invitation.fromImage} />
                        <AvatarFallback>{invitation.from[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant={invitation.type === "board" ? "default" : "secondary"}>
                            {invitation.type === "board" ? "Board Collaboration" : "Connection"}
                          </Badge>
                          <span className="text-sm text-muted-foreground">{invitation.time}</span>
                        </div>
                        <p className="mb-1">
                          <span className="font-semibold">{invitation.from}</span>{" "}
                          {invitation.message}{" "}
                          {invitation.boardName && (
                            <span className="font-semibold">{invitation.boardName}</span>
                          )}
                        </p>
                        <div className="flex gap-2 mt-4">
                          <Button
                            className="pinterest-btn"
                            onClick={() => handleAccept(invitation.id)}
                          >
                            Accept
                          </Button>
                          <Button
                            variant="outline"
                            className="rounded-full"
                            onClick={() => handleDecline(invitation.id)}
                          >
                            Decline
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground mb-2">No pending invitations</p>
              <p className="text-sm text-muted-foreground">
                You're all caught up!
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Invitations;
