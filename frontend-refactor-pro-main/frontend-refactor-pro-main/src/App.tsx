import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import PinDetail from "./pages/PinDetail";
import CreatePin from "./pages/CreatePin";
import Profile from "./pages/Profile";
import Boards from "./pages/Boards";
import Search from "./pages/Search";
import Followers from "./pages/Followers";
import Following from "./pages/Following";
import Invitations from "./pages/Invitations";
import BusinessProfiles from "./pages/BusinessProfiles";
import Sponsored from "./pages/Sponsored";
import Explore from "./pages/Explore";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/pin/:id" element={<PinDetail />} />
          <Route path="/create-pin" element={<CreatePin />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/boards" element={<Boards />} />
          <Route path="/search" element={<Search />} />
          <Route path="/followers" element={<Followers />} />
          <Route path="/following" element={<Following />} />
          <Route path="/invitations" element={<Invitations />} />
          <Route path="/business-profiles" element={<BusinessProfiles />} />
          <Route path="/sponsored" element={<Sponsored />} />
          <Route path="/explore" element={<Explore />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
