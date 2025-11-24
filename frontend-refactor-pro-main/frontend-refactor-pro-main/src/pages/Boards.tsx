import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import { Plus, MoreHorizontal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import api from "@/api/client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Board = {
  id: number;
  name: string;
  description?: string;
  coverImageUrl?: string;
  pinCount: number;
  collaboratorCount?: number;
  private: boolean;
};

const Boards = () => {
  const { toast } = useToast();

  const [boards, setBoards] = useState<Board[]>([]);
  const [createOpen, setCreateOpen] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔹 Load boards from backend
  const loadBoards = async () => {
    try {
      const res = await api.get<Board[]>("/api/boards/me");
      setBoards(res.data);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error loading boards",
        description: "Could not fetch your boards. Please try again.",
      });
    }
  };

  useEffect(() => {
    loadBoards();
  }, []);

  // 🔹 Create board handler
  const handleCreateBoard = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast({
        variant: "destructive",
        title: "Board name is required",
      });
      return;
    }

    try {
      setLoading(true);

      await api.post("/api/boards", {
        name,
        description,
        // backend expects "private" → maps to isPrivate field
        private: isPrivate,
      });

      toast({
        title: "Board created",
        description: "Your board has been created successfully.",
      });

      setName("");
      setDescription("");
      setIsPrivate(false);
      setCreateOpen(false);

      await loadBoards();
    } catch (error: any) {
      console.error(error);
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Failed to create board";
      toast({
        variant: "destructive",
        title: "Error",
        description: msg,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">Your Boards</h1>
            <Button
              onClick={() => setCreateOpen(true)}
              className="pinterest-btn rounded-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create board
            </Button>
          </div>

          {/* Boards grid */}
          {boards.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {boards.map((board) => (
                <Card
                  key={board.id}
                  className="pinterest-card cursor-pointer group"
                >
                  <CardContent className="p-0 relative">
                    <img
                      src={
                        board.coverImageUrl ||
                        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400"
                      }
                      alt={board.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="bg-white/90 hover:bg-white rounded-full"
                      >
                        <MoreHorizontal className="w-5 h-5 text-foreground" />
                      </Button>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-1">
                        {board.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {board.pinCount} pins
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">
              You don&apos;t have any boards yet. Create one to get started!
            </p>
          )}
        </div>
      </main>

      {/* 🔹 Create Board Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create board</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleCreateBoard} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name *</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Home decor ideas"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is this board about?"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                id="private"
                type="checkbox"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
              />
              <label htmlFor="private" className="text-sm">
                Keep this board secret
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Boards;
