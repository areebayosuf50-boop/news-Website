import React, { useState, useEffect, useMemo } from 'react';

// We define direct SVG components to guarantee 100% independence from any external package.
const SearchIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const SunIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>
);

const MoonIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
  </svg>
);

const FlameIcon = ({ className = "w-4 h-4", fill = "none" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
  </svg>
);

const PlayIcon = ({ className = "w-4 h-4", fill = "none" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

const MailIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
  </svg>
);

const ChevronRightIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6"></path>
  </svg>
);

const ChevronLeftIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6"></path>
  </svg>
);

const UserIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const CalendarIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const BookmarkIcon = ({ className = "w-4 h-4", fill = "none" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
  </svg>
);

const BookmarkCheckIcon = ({ className = "w-4 h-4", fill = "none" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
    <path stroke="currentColor" strokeWidth="2" d="m9 10 2 2 4-4" />
  </svg>
);

const Share2Icon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
  </svg>
);

const XIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18M6 6l12 12"></path>
  </svg>
);

const TrendingUpIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline>
  </svg>
);

const NewspaperIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path><path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6Z"></path>
  </svg>
);

const SendIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const CheckCircle2Icon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path>
  </svg>
);

const PhoneIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const MapPinIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const MenuIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line>
  </svg>
);

const newsData = [
  {
    id: 1,
    title: "Global Summit Agrees on New Carbon Caps and Eco-Credits",
    category: "Politics",
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1000",
    summary: "World leaders have hammered out a historic agreement at the environmental summit, instituting binding emission reductions and launching global green investment credits.",
    content: "The global summit reached a watershed moment today as delegates from over 190 nations finalized a binding framework targeting critical carbon caps. The agreement, set to take effect starting next fiscal year, outlines mandatory decreases in industrial emissions while standardizing clean energy credits. Environmental advocates have hailed the decision as a decisive turn, although industrial representatives express concerns regarding implementation timelines.",
    author: "Elena Rostova",
    date: "May 18, 2026",
    trending: true,
    views: "12.4k",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Quantum Computing Hardware achieves Quantum Supremacy Milestone",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=1000",
    summary: "A leading tech laboratory has unveiled a 1000-qubit stable processor capable of solving cryptographic models in seconds that would take supercomputers millenia.",
    content: "In a groundbreaking development for theoretical physics and engineering, researchers have successfully maintained stable quantum coherence on a brand new 1000-qubit processor. This machine executed fault-tolerant error correction pipelines flawlessly, confirming computational speeds far beyond any silicon-based silicon architecture. This leap paves the unexpected pathways for quantum cryptography, molecular modeling, and immediate logistics optimization.",
    author: "Dr. Alan Chen",
    date: "May 17, 2026",
    trending: true,
    views: "18.1k",
    readTime: "7 min read"
  },
  {
    id: 3,
    title: "Markets Rally as Inflation Indexes Level to Target 2% Rates",
    category: "Business",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=1000",
    summary: "Central banks express confidence as consumer price indexes fall into place, sparking an immediate rally across major world exchanges.",
    content: "Wall Street and international markets reacted with robust gains following the early morning release of the latest price reports. With indices showing inflation settling exactly at the targeted 2% ceiling, traders are anticipating a series of rate reductions throughout the second half of the year. Financial analysts advise caution but acknowledge that the current numbers signify a soft landing pattern.",
    author: "Marcus Vance",
    date: "May 16, 2026",
    trending: false,
    views: "8.9k",
    readTime: "4 min read"
  },
  {
    id: 4,
    title: "In-vivo Nano-Bots Successfully Eradicate Pathogenic Cells in Clinical Trials",
    category: "Health",
    image: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=1000",
    summary: "A medical research team announces breakthrough target-specific cell eradication results utilizing smart biotechnology delivery systems.",
    content: "Human trials for automated nanoscale biomedical delivery systems have exceeded all primary expectations. Operating inside laboratory trial systems, these biological bots located and systematically neutralized mutated cells without damaging adjacent healthy tissue. While regulatory approval is expected to take another twelve months, the primary oncological datasets reflect an incredible victory.",
    author: "Dr. Sarah Jenkins",
    date: "May 15, 2026",
    trending: true,
    views: "22.5k",
    readTime: "6 min read"
  },
  {
    id: 5,
    title: "Championship Underdog Secures Historic Victory in Final Minutes",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=1000",
    summary: "A sensational last-second tactical play drives the tournament wildcards to capture the golden cup in front of millions of fans worldwide.",
    content: "In what is already being labeled as the comeback story of the decade, the visiting wildcards secured their final victory with a beautifully coordinated offensive sequence in the final thirty seconds of play. Refusing to settle for safe defense, the coaching crew authorized a high-risk deep pass that caught the champions off balance, setting off ecstatic celebrations across the home stadium.",
    author: "Thomas Reynolds",
    date: "May 14, 2026",
    trending: false,
    views: "15.2k",
    readTime: "3 min read"
  },
  {
    id: 6,
    title: "Deep Space Telescope Unveils Intricate Atmospheric Details of Exoplanet",
    category: "Science",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
    summary: "Spectrometer analyses demonstrate water vapor and methane clouds hovering in the atmosphere of a habitable-zone planet located 40 light years away.",
    content: "Astronomers utilizing the newly deployed deep space array have published atmospheric readings for exoplanet Kepler-186f. The absorption spectrum indicates robust signs of vaporized water, methane gas cycles, and possibly dense nitrogen-based storm fronts. The discovery dramatically updates current habitable planetary search algorithms and raises exciting prospects for atmospheric research.",
    author: "Amara Okoro",
    date: "May 13, 2026",
    trending: true,
    views: "14.7k",
    readTime: "8 min read"
  },
  {
    id: 7,
    title: "AI Regulation Framework Ratified by Multi-National Task Force",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=1000",
    summary: "The newly formed Alliance on Intelligent Systems signs mandatory algorithmic transparency safeguards to minimize societal risk factors.",
    content: "Following intense deliberations in Geneva, tech leaders and legislative authorities have agreed upon a shared regulatory blueprint. Under this standard, any model scale exceeding specified compute parameters must submit to deep third-party auditing and register synthetic training sources. Industry response is split, with large firms endorsing the safety guidelines and open-source networks warning against potential market stagnation.",
    author: "Elena Rostova",
    date: "May 12, 2026",
    trending: false,
    views: "9.3k",
    readTime: "5 min read"
  },
  {
    id: 8,
    title: "Billion-Dollar Urban Green Renewal Project Commences Construction",
    category: "Politics",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1000",
    summary: "Metropolitan developers plan to integrate dense vertical gardens, pedestrian skywalks, and smart water management grids into standard zones.",
    content: "City planners kicked off the construction phase of the landmark Green Corridor initiative today. Spanning three commercial sectors, the massive project will systematically substitute legacy concrete zones with dynamic biodiverse skywalks, micro-climate cooling parks, and advanced greywater processing systems. Project heads state the goal is to lower ambient city temperatures while offering green public workspaces.",
    author: "Marcus Vance",
    date: "May 10, 2026",
    trending: false,
    views: "11.1k",
    readTime: "6 min read"
  }
];

const videoNews = [
  {
    id: "v1",
    title: "Inside the Future Quantum Labs: Hardware Tour",
    duration: "10:42",
    thumbnail: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=600",
    youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    views: "45K views",
    category: "Tech Special"
  },
  {
    id: "v2",
    title: "Global Carbon Agreement: What Changed?",
    duration: "15:20",
    thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600",
    youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    views: "22K views",
    category: "Analysis"
  },
  {
    id: "v3",
    title: "Underdog Victory - Behind the Scenes Playbook",
    duration: "08:15",
    thumbnail: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=600",
    youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    views: "98K views",
    category: "Sports"
  }
];

const categories = [
  { name: "All", count: newsData.length, color: "bg-red-600 text-white" },
  { name: "Politics", count: newsData.filter(n => n.category === "Politics").length, color: "bg-blue-600 text-white" },
  { name: "Business", count: newsData.filter(n => n.category === "Business").length, color: "bg-emerald-600 text-white" },
  { name: "Technology", count: newsData.filter(n => n.category === "Technology").length, color: "bg-purple-600 text-white" },
  { name: "Health", count: newsData.filter(n => n.category === "Health").length, color: "bg-cyan-600 text-white" },
  { name: "Sports", count: newsData.filter(n => n.category === "Sports").length, color: "bg-orange-600 text-white" },
  { name: "Science", count: newsData.filter(n => n.category === "Science").length, color: "bg-indigo-600 text-white" }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarks, setBookmarks] = useState([]);
  const [activeArticle, setActiveArticle] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(videoNews[0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Custom toast notification system to avoid 'alert()'
  const [toastMessage, setToastMessage] = useState("");

  // Form states
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const articlesPerPage = 4;

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage("");
    }, 3500);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("chronicle_theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
    }
    const savedBookmarks = localStorage.getItem("chronicle_bookmarks");
    if (savedBookmarks) {
      setBookmarks(JSON.parse(savedBookmarks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("chronicle_theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const filteredArticles = useMemo(() => {
    return newsData.filter(article => {
      const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            article.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Handle page resets when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  const paginatedArticles = useMemo(() => {
    const startIndex = (currentPage - 1) * articlesPerPage;
    return filteredArticles.slice(startIndex, startIndex + articlesPerPage);
  }, [filteredArticles, currentPage]);

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);

  const handlePageChange = (pageNum) => {
    setIsLoading(true);
    const element = document.getElementById('latest-news');
    if (element) {
      window.scrollTo({ top: element.offsetTop - 120, behavior: 'smooth' });
    }
    setTimeout(() => {
      setCurrentPage(pageNum);
      setIsLoading(false);
    }, 600);
  };

  const handleToggleBookmark = (id, e) => {
    if (e) e.stopPropagation();
    let updated;
    if (bookmarks.includes(id)) {
      updated = bookmarks.filter(bId => bId !== id);
      showToast("Story removed from your bookmarks.");
    } else {
      updated = [...bookmarks, id];
      showToast("Story saved to your bookmarks successfully!");
    }
    setBookmarks(updated);
    localStorage.setItem("chronicle_bookmarks", JSON.stringify(updated));
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim() !== "") {
      setNewsletterSubscribed(true);
      showToast("Thank you for subscribing to Weekly Briefings!");
      setTimeout(() => {
        setNewsletterEmail("");
        setNewsletterSubscribed(false);
      }, 5000);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setContactSubmitted(true);
      showToast("Your secure message was dispatched.");
      setTimeout(() => {
        setContactForm({ name: "", email: "", message: "" });
        setContactSubmitted(false);
      }, 5000);
    }
  };

  const featuredArticle = newsData[0];

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Dynamic inline styles for marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-custom-marquee {
          display: inline-block;
          animation: marquee 35s linear infinite;
        }
      `}</style>

      {}
      {/* STICKY HEADER */}
      <header className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-300 ${
        darkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200'
      } shadow-sm`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo area */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}>
              <div className="p-2.5 bg-red-600 text-white rounded-lg flex items-center justify-center shadow-lg shadow-red-600/20 transform hover:rotate-6 transition-transform">
                <NewspaperIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-black tracking-tighter uppercase font-serif">
                  The <span className="text-red-600">Chronicle</span>
                </span>
                <p className="text-[10px] tracking-widest uppercase font-semibold text-slate-500">Global Truth Integrity</p>
              </div>
            </div>

            {/* Desktop Navigation links */}
            <nav className="hidden md:flex space-x-1 lg:space-x-3">
              {["All", "Politics", "Technology", "Business", "Science"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 text-sm font-semibold rounded-md transition-all ${
                    selectedCategory === cat 
                      ? 'bg-red-600 text-white shadow-sm' 
                      : darkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <a 
                href="#video-desk" 
                className={`px-3 py-2 text-sm font-semibold rounded-md flex items-center gap-1.5 ${
                  darkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <PlayIcon className="w-4 h-4 text-red-600 fill-red-600/30" /> Video
              </a>
              <a 
                href="#contact" 
                className={`px-3 py-2 text-sm font-semibold rounded-md ${
                  darkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Contact
              </a>
            </nav>

            {/* Search, Theme, Bookmarks Actions */}
            <div className="hidden md:flex items-center gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`pl-9 pr-4 py-2 text-sm rounded-full w-48 focus:w-64 transition-all outline-none border focus:border-red-500 ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-100 border-slate-200 text-slate-800 placeholder-slate-400'
                  }`}
                />
                <SearchIcon className="w-4 h-4 absolute left-3 top-3.5 text-slate-400 pointer-events-none" />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-3 text-slate-400 hover:text-red-500"
                    aria-label="Clear Search"
                  >
                    <XIcon className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Theme Switcher Button */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full border transition-all ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                }`}
                title="Toggle Mode"
                aria-label="Toggle Theme Mode"
              >
                {darkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Actions: Menu + Theme Trigger */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full border ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-yellow-400' : 'bg-slate-100 border-slate-200 text-slate-600'
                }`}
                aria-label="Toggle Light Dark Mode"
              >
                {darkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
              </button>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-lg border ${
                  darkMode ? 'border-slate-800 bg-slate-900 text-slate-300' : 'border-slate-200 bg-slate-100 text-slate-700'
                }`}
                aria-label="Toggle Navigation Menu"
              >
                <MenuIcon className="w-6 h-6" />
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-t px-4 pt-4 pb-6 transition-colors duration-300 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-9 pr-4 py-2 rounded-lg border focus:border-red-500 focus:outline-none ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-slate-100 border-slate-200 text-slate-800 placeholder-slate-400'
                }`}
              />
              <SearchIcon className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
            </div>

            <span className="block text-xs font-bold tracking-wider text-slate-400 uppercase mb-2">Categories</span>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => {
                    setSelectedCategory(cat.name);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 text-sm font-semibold rounded-lg text-left transition-all ${
                    selectedCategory === cat.name
                      ? 'bg-red-600 text-white'
                      : darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 border-t pt-4 border-slate-200 dark:border-slate-800">
              <a 
                href="#video-desk" 
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 ${
                  darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                <PlayIcon className="w-4 h-4 text-red-600" /> Videos
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold ${
                  darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                Contact Desk
              </a>
            </div>
          </div>
        )}
      </header>

      {}
      {/* BREAKING NEWS TICKER */}
      <div className="bg-slate-900 border-y border-red-600 text-white overflow-hidden py-3 shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-4 relative">
          <div className="bg-red-600 text-white text-[11px] font-black tracking-widest uppercase px-3 py-1 rounded flex items-center gap-1.5 shrink-0 animate-pulse">
            <FlameIcon className="w-3.5 h-3.5 fill-white" /> Breaking
          </div>
          <div className="relative w-full overflow-hidden whitespace-nowrap">
            <div className="inline-block animate-custom-marquee hover:[animation-play-state:paused] cursor-pointer">
              {newsData.map((news) => (
                <span 
                  key={news.id} 
                  onClick={() => setActiveArticle(news)}
                  className="mx-8 font-medium text-sm text-slate-100 hover:text-red-400 hover:underline transition-colors"
                >
                  ⚡ &nbsp;{news.title}
                </span>
              ))}
              {/* Duplicate loop for seamless continuous animation effect */}
              {newsData.map((news) => (
                <span 
                  key={`dup-${news.id}`} 
                  onClick={() => setActiveArticle(news)}
                  className="mx-8 font-medium text-sm text-slate-100 hover:text-red-400 hover:underline transition-colors"
                >
                  ⚡ &nbsp;{news.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {}
        {/* HERO SECTION / FEATURED ARTICLE */}
        {selectedCategory === "All" && !searchQuery && (
          <section className="mb-12">
            <div className={`relative overflow-hidden rounded-2xl border ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            } shadow-xl group`}>
              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* Image panel */}
                <div className="lg:col-span-7 relative h-64 sm:h-96 lg:h-full overflow-hidden">
                  <img 
                    src={featuredArticle.image} 
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3.5 py-1 text-xs font-black tracking-wider uppercase rounded-full bg-red-600 text-white shadow-lg">
                      Featured
                    </span>
                    <span className="px-3.5 py-1 text-xs font-bold tracking-wider uppercase rounded-full bg-slate-900/85 text-white backdrop-blur-sm">
                      {featuredArticle.category}
                    </span>
                  </div>
                </div>

                {/* Content Panel */}
                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4">
                      <span className="flex items-center gap-1"><UserIcon className="w-3.5 h-3.5 text-red-600" /> {featuredArticle.author}</span>
                      <span className="flex items-center gap-1"><CalendarIcon className="w-3.5 h-3.5 text-red-600" /> {featuredArticle.date}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black tracking-tight leading-tight mb-4 group-hover:text-red-600 transition-colors">
                      {featuredArticle.title}
                    </h2>
                    <p className={`text-sm sm:text-base mb-6 leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {featuredArticle.summary}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between border-t pt-6 border-slate-200 dark:border-slate-800">
                    <button
                      onClick={() => setActiveArticle(featuredArticle)}
                      className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:-translate-y-0.5 shadow-lg shadow-red-600/20"
                    >
                      Read Full Story <ChevronRightIcon className="w-4 h-4" />
                    </button>
                    
                    <button
                      onClick={(e) => handleToggleBookmark(featuredArticle.id, e)}
                      className={`p-3 rounded-lg border transition-all ${
                        bookmarks.includes(featuredArticle.id)
                          ? 'bg-red-50 text-red-600 border-red-200 dark:bg-red-950/30 dark:border-red-900/50'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400'
                      }`}
                      title={bookmarks.includes(featuredArticle.id) ? "Remove Bookmark" : "Bookmark Story"}
                    >
                      {bookmarks.includes(featuredArticle.id) ? (
                        <BookmarkCheckIcon className="w-5 h-5 text-red-600 fill-red-600" />
                      ) : (
                        <BookmarkIcon className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </section>
        )}

        {}
        {/* CATEGORY SELECTOR CARDS */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold font-serif tracking-tight border-l-4 border-red-600 pl-3">
              Browse Categories
            </h3>
            {searchQuery && (
              <span className="text-sm font-semibold text-slate-500">
                Found {filteredArticles.length} matching stories
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden group hover:shadow-md ${
                    isSelected 
                      ? 'border-red-600 shadow-lg' 
                      : darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full absolute top-4 right-4 ${
                    isSelected ? 'bg-red-600 animate-pulse' : 'bg-slate-300 dark:bg-slate-700'
                  }`} />
                  <p className={`text-sm font-bold tracking-tight mb-1 group-hover:text-red-500 transition-colors ${
                    isSelected ? 'text-red-500' : darkMode ? 'text-slate-100' : 'text-slate-900'
                  }`}>
                    {cat.name}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-400">
                    {cat.count} articles
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {}
        {/* CONTENT LAYOUT GRID: LATEST NEWS GRID & TRENDING SIDEBAR */}
        <div id="latest-news" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* LATEST NEWS COLUMN (8 cols) */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between border-b pb-4 mb-6 border-slate-200 dark:border-slate-800">
              <h3 className="text-2xl font-serif font-bold tracking-tight text-slate-900 dark:text-white">
                {selectedCategory} <span className="text-red-600 font-sans font-light">Chronicles</span>
              </h3>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Page {currentPage} of {Math.max(1, totalPages)}
              </span>
            </div>

            {/* Simulated Loading Skeleton Grid */}
            {isLoading ? (
              <div className="space-y-6">
                {[1, 2].map((sk) => (
                  <div key={sk} className="h-44 w-full rounded-xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
                ))}
              </div>
            ) : filteredArticles.length === 0 ? (
              /* Empty Search / Category state */
              <div className={`p-12 text-center rounded-2xl border ${
                darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div className="mx-auto w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                  <SearchIcon className="w-6 h-6 text-slate-400" />
                </div>
                <h4 className="text-lg font-bold mb-1">No matching articles found</h4>
                <p className="text-slate-400 text-sm max-w-sm mx-auto mb-6">
                  We couldn't locate any records matches your current parameters. Try adjusting keywords or category filters.
                </p>
                <button
                  onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              /* News Cards Grid list */
              <div className="space-y-6">
                {paginatedArticles.map((article) => (
                  <article 
                    key={article.id}
                    onClick={() => setActiveArticle(article)}
                    className={`group cursor-pointer p-4 rounded-xl border transition-all hover:shadow-xl hover:border-red-500/30 ${
                      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row gap-5">
                      {/* Card Thumbnail */}
                      <div className="sm:w-1/3 w-full h-44 sm:h-auto overflow-hidden rounded-lg relative shrink-0">
                        <img 
                          src={article.image} 
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-2 left-2 text-[10px] font-extrabold px-2 py-0.5 rounded bg-red-600 text-white tracking-wider uppercase">
                          {article.category}
                        </span>
                      </div>

                      {/* Card details */}
                      <div className="flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-2">
                            <span className="flex items-center gap-1">
                              <UserIcon className="w-3.5 h-3.5 text-red-500" /> {article.author}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <CalendarIcon className="w-3.5 h-3.5 text-red-500" /> {article.date}
                            </span>
                          </div>
                          
                          <h4 className="text-lg font-serif font-bold leading-tight mb-2 group-hover:text-red-600 transition-colors">
                            {article.title}
                          </h4>
                          
                          <p className={`text-sm line-clamp-2 leading-relaxed ${
                            darkMode ? 'text-slate-400' : 'text-slate-600'
                          }`}>
                            {article.summary}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/60 pt-3 mt-3">
                          <span className="text-xs font-semibold text-slate-400">
                            {article.readTime || "4 min read"} • {article.views} views
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => handleToggleBookmark(article.id, e)}
                              className={`p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-all ${
                                bookmarks.includes(article.id) ? 'text-red-500' : 'text-slate-400'
                              }`}
                              title="Add to Favorites"
                            >
                              {bookmarks.includes(article.id) ? (
                                <BookmarkCheckIcon className="w-4.5 h-4.5 fill-red-500 text-red-500" />
                              ) : (
                                <BookmarkIcon className="w-4.5 h-4.5" />
                              )}
                            </button>
                            <span className="text-sm font-bold text-red-600 flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                              Read <ChevronRightIcon className="w-4 h-4" />
                            </span>
                          </div>
                        </div>

                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {}
            {/* Interactive Dynamic Pagination Buttons */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-6 mt-8">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold border transition-all ${
                    currentPage === 1
                      ? 'text-slate-400 border-slate-200 dark:border-slate-800 cursor-not-allowed opacity-50'
                      : darkMode ? 'hover:bg-slate-800 text-white border-slate-700' : 'hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  <ChevronLeftIcon className="w-4 h-4" /> Previous
                </button>
                
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
                          currentPage === pageNum
                            ? 'bg-red-600 text-white shadow-md'
                            : darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold border transition-all ${
                    currentPage === totalPages
                      ? 'text-slate-400 border-slate-200 dark:border-slate-800 cursor-not-allowed opacity-50'
                      : darkMode ? 'hover:bg-slate-800 text-white border-slate-700' : 'hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  Next <ChevronRightIcon className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>

          {}
          {/* TRENDING SIDEBAR COLUMN (4 cols) */}
          <aside className="lg:col-span-4 space-y-8">
            <div className={`p-6 rounded-2xl border ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            } shadow-sm`}>
              <div className="flex items-center gap-2 border-b pb-4 mb-5 border-slate-200 dark:border-slate-800">
                <div className="p-1.5 bg-red-100 dark:bg-red-950/40 text-red-600 rounded">
                  <TrendingUpIcon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-black tracking-tight">
                  Trending Stories
                </h3>
              </div>

              <div className="space-y-4">
                {newsData.filter(news => news.trending).slice(0, 5).map((article, index) => (
                  <div 
                    key={article.id}
                    onClick={() => setActiveArticle(article)}
                    className="flex gap-4 group cursor-pointer border-b pb-4 last:border-0 last:pb-0 border-slate-100 dark:border-slate-800/50"
                  >
                    <span className="font-serif font-black text-3xl text-slate-300 dark:text-slate-700 group-hover:text-red-600 transition-colors w-8 shrink-0">
                      0{index + 1}
                    </span>
                    <div>
                      <span className="text-[10px] font-bold tracking-wider uppercase text-red-600">
                        {article.category}
                      </span>
                      <h4 className="text-sm font-semibold font-serif leading-snug tracking-tight group-hover:text-red-500 transition-colors mt-0.5">
                        {article.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        By {article.author} • {article.views} views
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Persisted Favorites quick box */}
            {bookmarks.length > 0 && (
              <div className={`p-6 rounded-2xl border ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              } shadow-sm`}>
                <div className="flex items-center gap-2 border-b pb-4 mb-4 border-slate-200 dark:border-slate-800">
                  <BookmarkIcon className="w-5 h-5 text-red-600 fill-red-600/30" />
                  <h3 className="text-lg font-serif font-black tracking-tight">
                    Bookmarked ({bookmarks.length})
                  </h3>
                </div>
                <div className="space-y-3">
                  {newsData.filter(item => bookmarks.includes(item.id)).map(article => (
                    <div 
                      key={article.id}
                      onClick={() => setActiveArticle(article)}
                      className="cursor-pointer group flex items-start gap-2 py-1.5"
                    >
                      <ChevronRightIcon className="w-4 h-4 text-red-600 shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
                      <span className="text-xs font-semibold group-hover:text-red-500 transition-colors line-clamp-2">
                        {article.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Dynamic Poll Component for Sidebar engagement */}
            <div className={`p-6 rounded-2xl border relative overflow-hidden ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            } shadow-sm`}>
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-red-600 mb-2">Chronicle Poll</h4>
              <p className="font-serif font-black text-base leading-snug mb-4">
                Are local central banks doing enough to secure the economic soft landing trend?
              </p>
              <div className="space-y-2.5">
                {[
                  { label: "Yes, indicators are ideal", val: "72%" },
                  { label: "No, action was delayed", val: "18%" },
                  { label: "Undecided/Neutral", val: "10%" }
                ].map((opt, oIdx) => (
                  <button 
                    key={oIdx}
                    onClick={() => showToast(`Poll Submitted: Selected "${opt.label}"`)}
                    className={`w-full text-left p-3 rounded-xl border text-xs font-semibold flex justify-between items-center transition-all ${
                      darkMode ? 'hover:bg-slate-800 border-slate-800' : 'hover:bg-slate-50 border-slate-100'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="text-red-600 font-extrabold">{opt.val}</span>
                  </button>
                ))}
              </div>
            </div>

          </aside>

        </div>

        {}
        {/* INTERACTIVE VIDEO BROADCAST PLAYLIST */}
        <section id="video-desk" className="mb-16">
          <div className="border-b pb-4 mb-6 border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <PlayIcon className="w-5 h-5 text-red-600 fill-red-600/30" />
            <h3 className="text-2xl font-serif font-black tracking-tight">
              Chronicle Video Broadcasts
            </h3>
          </div>

          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 rounded-2xl border ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          } shadow-lg`}>
            
            {/* Live Video Player Area */}
            <div className="lg:col-span-8 bg-slate-950 rounded-xl overflow-hidden relative group aspect-video flex items-center justify-center">
              <iframe
                title={selectedVideo.title}
                src={selectedVideo.youtubeUrl}
                className="w-full h-full border-0 absolute inset-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* Video Playlist Side Panel */}
            <div className="lg:col-span-4 flex flex-col justify-between h-full">
              <div>
                <span className="text-xs font-black tracking-wider text-red-600 uppercase mb-3 block">
                  Broadcast Playlist
                </span>
                <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2">
                  {videoNews.map((v) => {
                    const isSelected = selectedVideo.id === v.id;
                    return (
                      <div
                        key={v.id}
                        onClick={() => setSelectedVideo(v)}
                        className={`flex gap-3 p-2.5 rounded-xl cursor-pointer border transition-all ${
                          isSelected
                            ? 'border-red-600 bg-red-600/5 dark:bg-red-600/10'
                            : darkMode ? 'border-slate-800 hover:bg-slate-800/50' : 'border-slate-100 hover:bg-slate-100'
                        }`}
                      >
                        <div className="w-24 h-16 rounded-lg overflow-hidden shrink-0 relative">
                          <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover" />
                          <span className="absolute bottom-1 right-1 text-[9px] bg-slate-900/95 text-white font-mono px-1 rounded">
                            {v.duration}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] font-extrabold text-red-500 uppercase">{v.category}</span>
                          <h4 className="text-xs font-bold leading-tight line-clamp-2 mt-0.5">{v.title}</h4>
                          <span className="text-[10px] text-slate-400 block mt-1">{v.views}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-4 mt-4">
                <span className="text-xs text-slate-400 block mb-1">Now streaming:</span>
                <h4 className="text-sm font-black font-serif text-slate-900 dark:text-white line-clamp-1">
                  {selectedVideo.title}
                </h4>
              </div>
            </div>

          </div>
        </section>

        {}
        {/* NEWSLETTER SUBSCRIPTION COMPONENT */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_45%)]" />
            
            <div className="max-w-2xl relative">
              <span className="text-xs font-extrabold uppercase tracking-widest bg-white/20 text-white px-3 py-1 rounded-full mb-4 inline-block">
                Weekly Briefings
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif font-black tracking-tight mb-4">
                Stay updated with premium global reporting
              </h3>
              <p className="text-red-100 mb-8 text-sm sm:text-base leading-relaxed">
                Join our private directory of global economists, legal analysts, and tech founders who receive our curated analytical reports every Monday morning. No spam, ever.
              </p>

              {newsletterSubscribed ? (
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3 border border-white/20 max-w-lg">
                  <CheckCircle2Icon className="w-6 h-6 text-white shrink-0" />
                  <div>
                    <p className="font-bold text-sm">You are officially registered!</p>
                    <p className="text-xs text-red-100">The next intelligence dossier will reach you on Monday.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg">
                  <div className="relative flex-1">
                    <input
                      type="email"
                      required
                      placeholder="Enter your personal email..."
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-slate-950 placeholder-slate-400 outline-none focus:ring-2 focus:ring-red-300 transition-all font-medium text-sm"
                    />
                    <MailIcon className="w-5 h-5 text-slate-400 absolute left-4.5 top-4" />
                  </div>
                  <button
                    type="submit"
                    className="bg-slate-950 hover:bg-slate-900 text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all shadow-lg hover:-translate-y-0.5 active:translate-y-0 shrink-0"
                  >
                    Subscribe Newsletter
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {}
        {/* INTERACTIVE CONTACT COMPONENT */}
        <section id="contact" className="mb-12">
          <div className="border-b pb-4 mb-8 border-slate-200 dark:border-slate-800">
            <h3 className="text-2xl font-serif font-black tracking-tight">
              Get in Touch
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Information cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className={`p-6 rounded-2xl border ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              } shadow-sm`}>
                <h4 className="text-base font-serif font-bold mb-3">Editorial Desk</h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Do you have questions, corrections, or investigative submissions? Connect with our dedicated global desk team directly.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <MailIcon className="w-4 h-4 text-red-600" />
                    <span>editorial@chronicle.press</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <PhoneIcon className="w-4 h-4 text-red-600" />
                    <span>+1 (555) 234-5678</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <MapPinIcon className="w-4 h-4 text-red-600" />
                    <span>745 Fifth Avenue, New York, NY 10151</span>
                  </div>
                </div>
              </div>

              {/* Secure Tips Box */}
              <div className={`p-6 rounded-2xl border relative overflow-hidden ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              } shadow-sm`}>
                <div className="absolute top-0 right-0 w-2 h-full bg-red-600" />
                <h4 className="text-sm font-bold text-red-600 mb-1">Encrypted Tips Hotline</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  We maintain industry-standard cryptographic keys for secure whistleblower disclosures. Reach out via Signal or Telegram securely.
                </p>
              </div>
            </div>

            {/* Form desk */}
            <div className="lg:col-span-7">
              <div className={`p-6 sm:p-8 rounded-2xl border ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              } shadow-sm`}>
                
                {contactSubmitted ? (
                  <div className="text-center py-8">
                    <div className="w-14 h-14 bg-red-100 dark:bg-red-950/30 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <SendIcon className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold mb-1">Message Dispatched Securely</h4>
                    <p className="text-slate-400 text-sm max-w-sm mx-auto mb-4">
                      Thank you. Your request is queued inside our internal routing workspace. An associate from our office will connect with you.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:border-red-500 outline-none text-sm font-semibold transition-all ${
                            darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                          placeholder="Jane Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:border-red-500 outline-none text-sm font-semibold transition-all ${
                            darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                          placeholder="jane@domain.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Your Message
                      </label>
                      <textarea
                        required
                        rows="4"
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl border focus:border-red-500 outline-none text-sm font-semibold transition-all ${
                          darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                        placeholder="Write your message details..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm py-3 rounded-xl transition-all shadow-lg hover:-translate-y-0.5"
                    >
                      Send Message Desk
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>
        </section>

      </main>

      {}
      {/* FOOTER */}
      <footer className={`border-t transition-colors duration-300 ${
        darkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
            
            {/* Branding col */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 bg-red-600 text-white rounded flex items-center justify-center">
                  <NewspaperIcon className="w-5 h-5" />
                </div>
                <span className="text-xl font-black tracking-tighter uppercase font-serif">
                  The <span className="text-red-600">Chronicle</span>
                </span>
              </div>
              <p className="text-xs leading-relaxed max-w-sm mb-4 text-slate-400">
                A modern global news agency delivering unbiased investigative breakthroughs, business analyses, technological updates, and scientific perspectives 24 hours a day.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Explore Divisions</h5>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                {["Politics", "Technology", "Business", "Health", "Sports", "Science"].map((div) => (
                  <button 
                    key={div}
                    onClick={() => {
                      setSelectedCategory(div);
                      const element = document.getElementById('latest-news');
                      if (element) {
                        window.scrollTo({ top: element.offsetTop - 120, behavior: 'smooth' });
                      }
                    }}
                    className="text-left hover:text-red-500 transition-colors py-1"
                  >
                    {div}
                  </button>
                ))}
              </div>
            </div>

            {/* Operational Policies Links */}
            <div className="md:col-span-4">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Integrity Standards</h5>
              <ul className="space-y-2 text-xs font-semibold text-slate-400">
                <li><a href="#" className="hover:text-red-500">Editorial Code of Principles</a></li>
                <li><a href="#" className="hover:text-red-500">Ethics and Correction Guidelines</a></li>
                <li><a href="#" className="hover:text-red-500">Secure Whistleblower Standards</a></li>
                <li><a href="#" className="hover:text-red-500">Cookie and Data Privacy Regulations</a></li>
              </ul>
            </div>

          </div>

          <div className="border-t pt-8 border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-bold text-slate-400">
            <div>
              © {new Date().getFullYear()} The Chronicle Publishing Group. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-red-500">Facebook</a>
              <a href="#" className="hover:text-red-500">Twitter</a>
              <a href="#" className="hover:text-red-500">LinkedIn</a>
              <a href="#" className="hover:text-red-500">YouTube</a>
            </div>
          </div>

        </div>
      </footer>

      {}
      {/* FULL STORY DETAIL READ OVERLAY MODAL */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className={`w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border transition-colors duration-300 ${
            darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          } shadow-2xl relative`}>
            
            {/* Modal Header Actions */}
            <div className="sticky top-0 z-10 p-4 border-b flex justify-between items-center backdrop-blur bg-opacity-95 dark:border-slate-800 border-slate-100 bg-inherit">
              <span className="text-xs font-bold tracking-widest uppercase text-red-600">
                Reading: {activeArticle.category}
              </span>
              <button
                onClick={() => setActiveArticle(null)}
                className={`p-1.5 rounded-full border transition-all ${
                  darkMode ? 'bg-slate-850 hover:bg-slate-800 border-slate-800 text-white' : 'bg-slate-100 hover:bg-slate-200 border-slate-200'
                }`}
                title="Close Article"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                <span className="flex items-center gap-1">
                  <UserIcon className="w-3.5 h-3.5 text-red-500" /> By {activeArticle.author}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <CalendarIcon className="w-3.5 h-3.5 text-red-500" /> {activeArticle.date}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black tracking-tight leading-tight mb-6">
                {activeArticle.title}
              </h1>

              {/* Story Banner Image */}
              <div className="w-full h-64 sm:h-96 rounded-2xl overflow-hidden mb-6 shadow-md">
                <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" />
              </div>

              {/* Story Body Content */}
              <div className="space-y-4 text-base leading-relaxed font-serif text-slate-700 dark:text-slate-300">
                <p className="font-bold text-lg font-sans text-slate-900 dark:text-white border-l-4 border-red-600 pl-3.5 py-1">
                  {activeArticle.summary}
                </p>
                <p>{activeArticle.content}</p>
                <p>
                  As details continue to arrive regarding this unfolding story, political bodies and global observers are working around the clock to compile local and regional response variables. Stay tuned to the Chronicle network for immediate future briefings, expert panel updates, and video packages.
                </p>
              </div>

              {/* Action options at bottom */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t pt-6 mt-8 border-slate-200 dark:border-slate-800">
                <div className="text-xs text-slate-400">
                  Estimated read time: {activeArticle.readTime || "5 minutes"} • {activeArticle.views} views
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleToggleBookmark(activeArticle.id)}
                    className={`flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold border rounded-xl transition-all ${
                      bookmarks.includes(activeArticle.id)
                        ? 'bg-red-50 text-red-600 border-red-200 dark:bg-red-950/30 dark:border-red-900/50'
                        : darkMode ? 'border-slate-850 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {bookmarks.includes(activeArticle.id) ? (
                      <>
                        <BookmarkCheckIcon className="w-4.5 h-4.5 fill-red-600 text-red-600" /> Saved to Bookmarks
                      </>
                    ) : (
                      <>
                        <BookmarkIcon className="w-4.5 h-4.5" /> Bookmark Story
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => showToast("Story URL copied to system clipboard successfully!")}
                    className={`flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold border rounded-xl transition-all ${
                      darkMode ? 'border-slate-850 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Share2Icon className="w-4.5 h-4.5" /> Share Article
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {}
      {/* Toast Popup Notification Container */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 animate-bounce">
          <div className="bg-red-600 text-white font-semibold text-sm px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-2 border border-red-500">
            <CheckCircle2Icon className="w-5 h-5 text-white" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

    </div>
  );
}