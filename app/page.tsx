"use client";

import Header from "../components/Header";
import VideoCard from "../components/VideoCard";
import ChatWidget from "../components/ChatWidget";

// New "Vibe" Video Data
const HERO_VIDEO = {
  id: "hero-1",
  title: "Cyberpunk City Ambience - Neon Lights & Rain",
  thumbnail: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=1600&q=80",
  channelName: "Ambience Lab",
  views: "1.2M",
  postedAt: "LIVE",
  channelAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80",
  description: "Immerse yourself in the futuristic sounds of a cyberpunk city. Rain, neon lights, and distant sirens."
};

const VIDEOS = [
  {
    id: "v1",
    title: "Midnight Drive in Tokyo - 4K 60fps",
    thumbnail: "https://images.unsplash.com/photo-1565523098555-c266a259c844?w=800&q=80",
    channelName: "Travel Vibes",
    views: "450K",
    postedAt: "1 day ago",
    channelAvatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&q=80"
  },
  {
    id: "v2",
    title: "Abstract Liquid Art Tutorial",
    thumbnail: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=80",
    channelName: "Creative Flow",
    views: "89K",
    postedAt: "3 days ago",
    channelAvatar: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&q=80"
  },
  {
    id: "v3",
    title: "Future of AI: Inside the Machine",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
    channelName: "Tech Insider",
    views: "2.1M",
    postedAt: "1 week ago",
    channelAvatar: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=100&q=80"
  },
  {
    id: "v4",
    title: "Lo-Fi Beats for Coding",
    thumbnail: "https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=800&q=80",
    channelName: "Code & Chill",
    views: "330K",
    postedAt: "LIVE",
    channelAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
  },
  {
    id: "v5",
    title: "Neon Dreams: Synthwave Mix",
    thumbnail: "https://images.unsplash.com/photo-1563089145-599997674d42?w=800&q=80",
    channelName: "RetroWave",
    views: "150K",
    postedAt: "5 days ago",
    channelAvatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&q=80"
  },
  {
    id: "v6",
    title: "Minimalist Workspace Setup Tour 2026",
    thumbnail: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80",
    channelName: "Setup Wars",
    views: "900K",
    postedAt: "2 weeks ago",
    channelAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&q=80"
  }
];

export default function Home() {
  return (
    <div className="bg-background min-h-screen text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <Header />

      <main className="pt-24 px-6 md:px-12 pb-16 max-w-[1600px] mx-auto">
        
        {/* Hero Section */}
        <section className="mb-16 relative group cursor-pointer rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <img 
            src={HERO_VIDEO.thumbnail} 
            alt={HERO_VIDEO.title} 
            className="w-full h-[50vh] object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute bottom-0 left-0 p-8 z-20 w-full md:w-2/3">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-primary-foreground bg-primary rounded-full uppercase">
              Featured
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight drop-shadow-lg">
              {HERO_VIDEO.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-6 line-clamp-2">
              {HERO_VIDEO.description}
            </p>
            <div className="flex items-center gap-4">
              <img src={HERO_VIDEO.channelAvatar} alt={HERO_VIDEO.channelName} className="w-10 h-10 rounded-full border-2 border-primary" />
              <div>
                <p className="font-semibold">{HERO_VIDEO.channelName}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{HERO_VIDEO.views} views</span>
                    <span>•</span>
                    <span>{HERO_VIDEO.postedAt}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories / Filter (Visual only for now) */}
        <div className="flex gap-4 mb-10 overflow-x-auto pb-4 scrollbar-hide">
          {["All", "Neon", "Cyberpunk", "Coding", "Music", "Design", "Tech"].map((cat, i) => (
            <button 
              key={cat}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                i === 0 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                  : "bg-card hover:bg-muted text-foreground border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Video Grid - Masonry-ish feel with different aspect ratios if we had them, standard grid for now but styled */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-x-8 gap-y-12">
          {VIDEOS.map(video => (
            <div key={video.id} className="group cursor-pointer">
                {/* Custom wrapper to override VideoCard if needed, or just pass props. 
                    Assuming VideoCard handles its own rendering, but we wrap it for extra layout control if needed.
                */}
                <VideoCard {...video} />
            </div>
          ))}
        </div>
      </main>

      <ChatWidget />
    </div>
  );
}