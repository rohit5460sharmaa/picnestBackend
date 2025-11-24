import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Header from "@/components/Header";
import { Upload, X, Link as LinkIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import api from "@/api/client";

const CreatePin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [imagePreview, setImagePreview] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    link: "",
    board: "",
    altText: "",
    visibility: "public",
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const previewUrl = URL.createObjectURL(selectedFile);
      setImagePreview(previewUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!imagePreview || !file) {
      toast({
        variant: "destructive",
        title: "Image Required",
        description: "Please upload an image for your pin",
      });
      return;
    }

    if (!formData.title.trim()) {
      toast({
        variant: "destructive",
        title: "Title Required",
        description: "Please add a title for your pin",
      });
      return;
    }

    try {
      // 1️⃣ Upload image to backend → Cloudinary
      const uploadData = new FormData();
      uploadData.append("file", file);

      const uploadRes = await api.post("/api/files/upload", uploadData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      // Support both plain string and { url / secure_url } responses
      const imageUrl =
        (uploadRes.data && (uploadRes.data.url || uploadRes.data.secure_url)) ||
        uploadRes.data;

      if (!imageUrl) {
        throw new Error("Image URL missing from upload response");
      }

      // 2️⃣ Create pin with imageUrl
      const payload = {
        title: formData.title.trim(),
        description: formData.description,
        imageUrl,
        destinationLink: formData.link,
        category: formData.board || "general", // using board as category
        // altText & visibility can be added on backend later if needed
      };

      console.log("CREATE PIN payload:", payload);

      await api.post("/api/pins", payload);

      toast({
        title: "Pin Created!",
        description: "Your pin has been successfully created",
      });

      // Reset form
      setFormData({
        title: "",
        description: "",
        link: "",
        board: "",
        altText: "",
        visibility: "public",
      });
      setFile(null);
      setImagePreview("");

      navigate("/home");
    } catch (error: any) {
      console.error(
        "CREATE PIN ERROR:",
        error?.response?.status,
        error?.response?.data
      );

      toast({
        variant: "destructive",
        title: "Error",
        description:
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          "Failed to create pin. Please try again.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold mb-8">Create Pin</h1>

          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Image Upload Section */}
              <div>
                <Card className="border-2 border-dashed border-border hover:border-primary transition-colors">
                  <CardContent className="p-6">
                    {!imagePreview ? (
                      <label className="flex flex-col items-center justify-center cursor-pointer h-96">
                        <input
                          type="file"
                          accept="image/*,video/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
                          <Upload className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <p className="text-lg font-semibold mb-2">
                          Choose a file or drag and drop it here
                        </p>
                        <p className="text-sm text-muted-foreground">
                          We recommend using high-quality .jpg files
                        </p>
                      </label>
                    ) : (
                      <div className="relative">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-96 object-cover rounded-lg"
                        />
                        <Button
                          type="button"
                          size="icon"
                          variant="destructive"
                          className="absolute top-2 right-2 rounded-full"
                          onClick={() => {
                            setImagePreview("");
                            setFile(null);
                          }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Form Fields Section */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    placeholder="Add a title"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="text-lg"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Tell everyone what your pin is about"
                    rows={4}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="link">Link</Label>
                  <div className="relative">
                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="link"
                      type="url"
                      placeholder="Add a destination link"
                      value={formData.link}
                      onChange={(e) =>
                        setFormData({ ...formData, link: e.target.value })
                      }
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="board">Board *</Label>
                  <Select
                    value={formData.board}
                    onValueChange={(value) =>
                      setFormData({ ...formData, board: value })
                    }
                  >
                    <SelectTrigger id="board">
                      <SelectValue placeholder="Choose a board" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fashion">Fashion</SelectItem>
                      <SelectItem value="home-decor">Home Decor</SelectItem>
                      <SelectItem value="food">Food</SelectItem>
                      <SelectItem value="travel">Travel</SelectItem>
                      <SelectItem value="create">+ Create board</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="altText">Alt text</Label>
                  <Input
                    id="altText"
                    placeholder="Explain what people can see in the Pin"
                    value={formData.altText}
                    onChange={(e) =>
                      setFormData({ ...formData, altText: e.target.value })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Add alt text to improve accessibility and SEO
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="visibility">Visibility</Label>
                  <Select
                    value={formData.visibility}
                    onValueChange={(value) =>
                      setFormData({ ...formData, visibility: value })
                    }
                  >
                    <SelectTrigger id="visibility">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 rounded-full"
                    onClick={() => navigate(-1)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1 pinterest-btn">
                    Publish
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default CreatePin;
