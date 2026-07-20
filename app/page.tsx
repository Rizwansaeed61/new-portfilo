'use client';

import React, {useState, useEffect, useRef} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {
  Sparkles,
  ArrowUpRight,
  Star,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Send,
  MessageSquare,
  MapPin,
  Mail,
  Phone,
  Clock,
  Check,
  CheckCircle,
  Download,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Briefcase,
  GraduationCap,
  Award,
  PenTool,
  Search,
  X,
  Menu,
  // Added icons for Admin Panel
  Settings,
  Lock,
  Shield,
  Trash2,
  Edit2,
  PlusCircle,
  FileText,
  LayoutDashboard,
  LogOut,
  Undo2,
  Eye,
  EyeOff,
  Sliders,
  Users,
  Calculator,
} from 'lucide-react';

// Define TS Interfaces
interface Testimonial {
  id: number;
  rating: number;
  quote: string;
  author: string;
  role: string;
  image: string;
}

interface BlogPost {
  id: number;
  image: string;
  category: string;
  title: string;
  date: string;
  author: string;
}

interface Project {
  id: number;
  category: 'web' | 'ui-ux' | 'app' | 'all';
  title: string;
  subtitle: string;
  description: string;
  image: string;
  stats: { label: string; value: string }[];
  tags: string[];
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    rating: 5,
    quote: "Working with Jenny completely transformed our product experience. Her screen layouts are clean, modern, and perfectly aligned with our brand color. Communication was smooth, revisions were completed quickly, and every design decision felt thoughtful and strategic. The result was not only beautiful UI but also vastly improved usability and customer engagement.",
    author: "Alex Wilson",
    role: "Founder, BakeryBreak",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: 2,
    rating: 5,
    quote: "Jenny is a rare designer who understands business requirements as deeply as visual design. She designed our entire SaaS dashboard from scratch, presenting intricate analytical charts with stunning clarity. Our users constantly praise the intuitive layout. She delivered high-fidelity Figma files along with a robust design system that our developers loved implementing.",
    author: "Marcus Vance",
    role: "CTO, CloudPulse Analytics",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: 3,
    rating: 5,
    quote: "We hired Jenny for our e-commerce rebranding and web design. She has an exceptional eye for detail, balanced typography, and clean negative space. She is professional, timely, and receptive to feedback while bringing strong, authoritative design leadership to the table. Our sales conversion rate grew by 42% after launching the new layout!",
    author: "Sophia Reed",
    role: "Director of Brand, LÉclat Fashion",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
  },
];

const DEFAULT_PROJECTS: Project[] = [
  {
    id: 1,
    category: 'app',
    title: "BakeryShop",
    subtitle: "Bakery Shop Mobile App Portfolio",
    description: "A gorgeous, sensory-focused mobile application for an artisan bakery. Seamless ordering, interactive crust customization, and clean aesthetic micro-interactions.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    stats: [
      {label: "User Rating", value: "4.9/5"},
      {label: "Conversion Rate", value: "+38%"},
      {label: "Active Users", value: "14K+"},
    ],
    tags: ["Figma", "UI/UX Design", "Mobile App"],
  },
  {
    id: 2,
    category: 'web',
    title: "LÉclat Store",
    subtitle: "Clothing Store - Clothing & E-Commerce Website",
    description: "A luxury editorial e-commerce experience designed for a premium sustainable fashion brand. Focused on stunning typography, seamless grid layouts, and smooth transition previews.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800",
    stats: [
      {label: "Checkout Speed", value: "1.2s"},
      {label: "Sales Revenue", value: "+45%"},
      {label: "Visual Rating", value: "98/100"},
    ],
    tags: ["Web Design", "Sustainable", "Figma Design"],
  },
  {
    id: 3,
    category: 'ui-ux',
    title: "CloudPulse SaaS",
    subtitle: "SaaS Analytical Monitoring Dashboard",
    description: "A highly complex real-time cloud infrastructure monitoring workspace. Simplifying high-density data visualizations, metric feeds, and dark/light system states.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
    stats: [
      {label: "Response Speed", value: "Realtime"},
      {label: "Cognitive Load", value: "-25%"},
      {label: "Custom Widgets", value: "40+"},
    ],
    tags: ["Dashboard", "UI/UX Architecture", "Design System"],
  },
];

const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
    category: "UI Design",
    title: "The Magic Behind Clean Interfaces: Secrets of Negative Space",
    date: "15 June 2026",
    author: "Jenny Scott",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
    category: "Process",
    title: "From Concept to Clicks: The Art of Responsive Web Design",
    date: "02 June 2026",
    author: "Jenny Scott",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1581291518655-9523c932dedf?auto=format&fit=crop&q=80&w=800",
    category: "Technology",
    title: "The Art of Building Apps That Truly Connect with Users",
    date: "28 May 2026",
    author: "Jenny Scott",
  },
];

export default function Home() {
  // Navigation active section
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Services section state
  const [expandedService, setExpandedService] = useState<number>(1); // Default website design expanded (index 1)

  // Portfolio filters
  const [portfolioFilter, setPortfolioFilter] = useState<'all' | 'web' | 'ui-ux' | 'app'>('all');

  // Testimonial slider state
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Contact Form states
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Website Design',
    budget: '$5,000 - $10,000',
    country: 'United States',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittingForm, setSubmittingForm] = useState(false);

  // Custom Quote Interactive Estimator
  const [quotePlatform, setQuotePlatform] = useState<'landing' | 'full-web' | 'mobile' | 'dashboard'>('full-web');
  const [quotePages, setQuotePages] = useState<number>(5);
  const [quoteSpeed, setQuoteSpeed] = useState<'standard' | 'express'>('standard');

  // FAQ states
  const [expandedFaq, setExpandedFaq] = useState<number | null>(1); // Default second expanded

  // AI Chat states
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'assistant'; content: string}>>([
    {
      role: 'assistant',
      content: "Hi! I'm Jenny's AI Assistant. Ask me anything about her design philosophy, pricing, portfolio, or schedule a custom project consultation!",
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({behavior: 'smooth'});
  }, [chatMessages, chatLoading]);

  // Calculate estimated price directly on render (standard React 19 / Next.js best practice)
  let baseQuotePrice = 0;
  switch (quotePlatform) {
    case 'landing':
      baseQuotePrice = 1500;
      break;
    case 'full-web':
      baseQuotePrice = 3500;
      break;
    case 'mobile':
      baseQuotePrice = 4500;
      break;
    case 'dashboard':
      baseQuotePrice = 5000;
      break;
  }
  const pageQuoteCost = quotePages * 350;
  let totalQuotePrice = baseQuotePrice + pageQuoteCost;
  if (quoteSpeed === 'express') {
    totalQuotePrice = totalQuotePrice * 1.35; // 35% express delivery premium
  }
  const estimatedPrice = Math.round(totalQuotePrice);

  // Dynamic content states
  const [isMounted, setIsMounted] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [customEstimates, setCustomEstimates] = useState<any[]>([]);

  // Admin Portal specific states
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showPasswordGate, setShowPasswordGate] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPasswordText, setShowPasswordText] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState<'overview' | 'projects' | 'blogs' | 'testimonials' | 'inquiries' | 'estimates'>('overview');

  // Slide-over / Modal editor states
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [editingBlog, setEditingBlog] = useState<Partial<BlogPost> | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);
  const [replyingToInquiry, setReplyingToInquiry] = useState<any | null>(null);
  const [simulatedReplyContent, setSimulatedReplyContent] = useState('');
  const [isGeneratingReply, setIsGeneratingReply] = useState(false);

  // Load from localStorage on client mount
  useEffect(() => {
    setTimeout(() => {
      setIsMounted(true);

      const localProjects = localStorage.getItem('jenny_projects');
      if (localProjects) {
        setProjects(JSON.parse(localProjects));
      } else {
        setProjects(DEFAULT_PROJECTS);
        localStorage.setItem('jenny_projects', JSON.stringify(DEFAULT_PROJECTS));
      }

      const localBlogs = localStorage.getItem('jenny_blogs');
      if (localBlogs) {
        setBlogs(JSON.parse(localBlogs));
      } else {
        setBlogs(DEFAULT_BLOGS);
        localStorage.setItem('jenny_blogs', JSON.stringify(DEFAULT_BLOGS));
      }

      const localTestimonials = localStorage.getItem('jenny_testimonials');
      if (localTestimonials) {
        setTestimonials(JSON.parse(localTestimonials));
      } else {
        setTestimonials(DEFAULT_TESTIMONIALS);
        localStorage.setItem('jenny_testimonials', JSON.stringify(DEFAULT_TESTIMONIALS));
      }

      const defaultInquiries = [
        {
          id: 1,
          name: "David K.",
          email: "david@example.com",
          phone: "+1 (555) 902-1244",
          service: "UI/UX Design",
          budget: "$10,000 - $20,000",
          country: "Canada",
          message: "We're looking to overhaul our existing mobile banking flow. Love your bakery shop micro-interactions! Would love to jump on a brief call next Tuesday.",
          date: "18 July 2026",
          read: false,
        },
        {
          id: 2,
          name: "Eléna Rostova",
          email: "elena@rostova-retail.fr",
          phone: "+33 6 1234 5678",
          service: "Website Design",
          budget: "$5,000 - $10,000",
          country: "France",
          message: "Bonjour Jenny! We are launching a boutique jewelry brand online and need a highly sophisticated Shopify experience. Your fashion store design is brilliant.",
          date: "16 July 2026",
          read: true,
        }
      ];

      const localInquiries = localStorage.getItem('jenny_inquiries');
      if (localInquiries) {
        setInquiries(JSON.parse(localInquiries));
      } else {
        setInquiries(defaultInquiries);
        localStorage.setItem('jenny_inquiries', JSON.stringify(defaultInquiries));
      }

      const defaultEstimates = [
        {
          id: 1,
          platform: "Mobile App",
          screens: 12,
          speed: "express",
          estimatedPrice: 11745,
          date: "19 July 2026",
        }
      ];

      const localEstimates = localStorage.getItem('jenny_estimates');
      if (localEstimates) {
        setCustomEstimates(JSON.parse(localEstimates));
      } else {
        setCustomEstimates(defaultEstimates);
        localStorage.setItem('jenny_estimates', JSON.stringify(defaultEstimates));
      }

      // Check if admin is logged in
      const loggedIn = sessionStorage.getItem('jenny_admin_logged');
      if (loggedIn === 'true') {
        setIsAdminLoggedIn(true);
      }
    }, 0);
  }, []);

  // Save State functions
  const saveProjects = (newProjects: Project[]) => {
    setProjects(newProjects);
    localStorage.setItem('jenny_projects', JSON.stringify(newProjects));
  };

  const saveBlogs = (newBlogs: BlogPost[]) => {
    setBlogs(newBlogs);
    localStorage.setItem('jenny_blogs', JSON.stringify(newBlogs));
  };

  const saveTestimonials = (newTestimonials: Testimonial[]) => {
    setTestimonials(newTestimonials);
    localStorage.setItem('jenny_testimonials', JSON.stringify(newTestimonials));
  };

  const saveInquiries = (newInquiries: any[]) => {
    setInquiries(newInquiries);
    localStorage.setItem('jenny_inquiries', JSON.stringify(newInquiries));
  };

  const saveEstimates = (newEstimates: any[]) => {
    setCustomEstimates(newEstimates);
    localStorage.setItem('jenny_estimates', JSON.stringify(newEstimates));
  };

  // Safe variables fallback for SSR pre-hydration
  const currentProjects = isMounted ? projects : DEFAULT_PROJECTS;
  const currentBlogs = isMounted ? blogs : DEFAULT_BLOGS;
  const currentTestimonials = isMounted ? testimonials : DEFAULT_TESTIMONIALS;

  // Navigation click handler with smooth scroll
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    
    if (sectionId === 'admin') {
      return; // Handled separately
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({behavior: 'smooth'});
    }
  };
  // INNER RENDER COMPONENT: Admin Dashboard Layout
  const renderAdminDashboard = () => {
    if (!isAdminLoggedIn) return null;

    const totalInquiries = inquiries.length;
    const unreadInquiries = inquiries.filter(i => !i.read).length;
    const totalProjects = projects.length;
    const totalBlogs = blogs.length;
    const totalEstimatesCount = customEstimates.length;
    
    const estimatedRevenue = customEstimates.reduce((sum, est) => sum + (est.estimatedPrice || 0), 0) + 
                             inquiries.reduce((sum, inq) => {
                               if (inq.budget && inq.budget.includes('$')) {
                                 const match = inq.budget.replace(/,/g, '').match(/\d+/);
                                 return sum + (match ? parseInt(match[0]) : 5000);
                               }
                               return sum + 5000;
                             }, 0);

    return (
      <div id="admin" className="py-12 bg-[#100D09] border-b border-[#2C2419] min-h-[80vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* TITLE BAR */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[#2C2419] pb-8 mb-8 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#E59500] uppercase mb-2">
                <Shield className="w-3.5 h-3.5" />
                <span>Jenny Scott Administration Hub</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-[#F9F7F2]">
                Control <span className="text-[#E59500]">Panel</span>
              </h1>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  if (confirm("Are you sure you want to reset all portfolio contents, blogs, testimonials, and inquiries to original demo defaults? This will overwrite your current changes.")) {
                    localStorage.removeItem('jenny_projects');
                    localStorage.removeItem('jenny_blogs');
                    localStorage.removeItem('jenny_testimonials');
                    localStorage.removeItem('jenny_inquiries');
                    localStorage.removeItem('jenny_estimates');
                    setProjects(DEFAULT_PROJECTS);
                    setBlogs(DEFAULT_BLOGS);
                    setTestimonials(DEFAULT_TESTIMONIALS);
                    setInquiries([]);
                    setCustomEstimates([]);
                    alert("Portfolio successfully reset to developer defaults!");
                    window.location.reload();
                  }
                }}
                className="px-4 py-2 text-xs font-semibold bg-[#231F17] hover:bg-[#2F2920] text-[#A69D92] hover:text-[#E59500] rounded-xl border border-[#2C2419] transition-all cursor-pointer inline-flex items-center gap-1.5"
                title="Restore default database layout"
              >
                <Undo2 className="w-3.5 h-3.5" />
                Reset Defaults
              </button>

              <button
                onClick={() => handleNavClick('home')}
                className="px-4 py-2 text-xs font-semibold bg-[#231F17] hover:bg-[#2F2920] text-[#F9F7F2] hover:text-[#E59500] rounded-xl border border-[#2C2419] transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                Exit Admin
              </button>

              <button
                onClick={() => {
                  setIsAdminLoggedIn(false);
                  sessionStorage.removeItem('jenny_admin_logged');
                  handleNavClick('home');
                }}
                className="px-4 py-2 text-xs font-semibold bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/20 transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          </div>

          {/* TAB BUTTONS */}
          <div className="flex overflow-x-auto pb-4 gap-2 border-b border-[#2C2419]/50 mb-8 scrollbar-thin">
            {[
              { id: 'overview', label: 'Overview', count: unreadInquiries ? `${unreadInquiries} New` : null, icon: LayoutDashboard },
              { id: 'projects', label: 'Projects', count: totalProjects, icon: Briefcase },
              { id: 'blogs', label: 'Blog Posts', count: totalBlogs, icon: FileText },
              { id: 'testimonials', label: 'Testimonials', count: testimonials.length, icon: Users },
              { id: 'inquiries', label: 'Inquiries Feed', count: unreadInquiries || null, icon: Mail },
              { id: 'estimates', label: 'Scope Estimates', count: totalEstimatesCount || null, icon: Calculator }
            ].map((tab) => {
              const IconComp = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveAdminTab(tab.id as any)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2 shrink-0 ${
                    activeAdminTab === tab.id
                      ? 'bg-[#E59500] text-[#15120E]'
                      : 'bg-[#231F17]/50 text-[#A69D92] hover:text-[#F9F7F2] hover:bg-[#231F17] border border-[#2C2419]'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.count !== null && (
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold ${
                      activeAdminTab === tab.id
                        ? 'bg-[#15120E] text-[#E59500]'
                        : tab.id === 'inquiries' && unreadInquiries > 0
                          ? 'bg-red-500 text-white animate-pulse'
                          : 'bg-[#2C2419] text-[#A69D92]'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab 1: OVERVIEW */}
          {activeAdminTab === 'overview' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Pipeline Value", value: `$${estimatedRevenue.toLocaleString()}`, sub: "Saved scopes & contact budgets", color: "text-[#E59500]", icon: Sparkles },
                  { label: "Active Projects", value: totalProjects, sub: "Dynamic gallery list items", color: "text-[#F9F7F2]", icon: Briefcase },
                  { label: "Total Articles", value: totalBlogs, sub: "Knowledge posts published", color: "text-[#F9F7F2]", icon: FileText },
                  { label: "Unread Inquiries", value: unreadInquiries, sub: "Requires attention or replies", color: unreadInquiries > 0 ? "text-red-400" : "text-[#A69D92]", icon: Mail }
                ].map((stat, i) => {
                  const IconC = stat.icon;
                  return (
                    <div key={i} className="bg-[#231F17]/30 border border-[#2C2419] p-6 rounded-2xl flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-mono text-[#6B6053] uppercase tracking-wider mb-1">{stat.label}</p>
                        <p className={`text-2xl font-bold ${stat.color} tracking-tight`}>{stat.value}</p>
                        <p className="text-[10px] text-[#A69D92] mt-1.5">{stat.sub}</p>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-[#231F17] flex items-center justify-center border border-[#2C2419] text-[#6B6053]">
                        <IconC className="w-5 h-5" />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 bg-[#231F17]/20 border border-[#2C2419] p-6 rounded-3xl space-y-6">
                  <div className="flex justify-between items-center border-b border-[#2C2419]/50 pb-4">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#E59500]" />
                      <h3 className="font-bold text-sm text-[#F9F7F2]">Recent Client Inquiries</h3>
                    </div>
                    <button
                      onClick={() => setActiveAdminTab('inquiries')}
                      className="text-[11px] font-semibold text-[#E59500] hover:underline cursor-pointer"
                    >
                      Go to Inbox &rarr;
                    </button>
                  </div>

                  <div className="space-y-4">
                    {inquiries.slice(0, 3).map((inq) => (
                      <div
                        key={inq.id}
                        onClick={() => {
                          setActiveAdminTab('inquiries');
                          // Mark as read and open reply drawer automatically
                          const updated = inquiries.map(i => i.id === inq.id ? { ...i, read: true } : i);
                          saveInquiries(updated);
                          setReplyingToInquiry(inq);
                        }}
                        className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                          !inq.read
                            ? 'bg-[#E59500]/5 border-[#E59500]/25 hover:bg-[#E59500]/10'
                            : 'bg-[#15120E]/50 border-[#2C2419] hover:bg-[#231F17]/30'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="font-bold text-xs text-[#F9F7F2]">{inq.name}</span>
                            <span className="text-[10px] font-mono text-[#6B6053] ml-2">({inq.country})</span>
                          </div>
                          <span className="text-[9px] font-mono text-[#6B6053]">{inq.date}</span>
                        </div>
                        <p className="text-xs text-[#A69D92] font-mono line-clamp-1 mb-2">
                          Service: <span className="text-[#E59500]">{inq.service}</span> | Budget: <span className="text-[#F9F7F2]">{inq.budget}</span>
                        </p>
                        <p className="text-xs text-[#A69D92] line-clamp-2 leading-relaxed">
                          &ldquo;{inq.message}&rdquo;
                        </p>
                      </div>
                    ))}

                    {inquiries.length === 0 && (
                      <div className="text-center py-10">
                        <p className="text-xs text-[#6B6053]">Your client inbox is empty. Test submissions in the Contact Form!</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#231F17]/20 border border-[#2C2419] p-6 rounded-3xl space-y-6">
                  <div className="flex items-center gap-2 border-b border-[#2C2419]/50 pb-4">
                    <Settings className="w-4 h-4 text-[#E59500]" />
                    <h3 className="font-bold text-sm text-[#F9F7F2]">Active Layout Summary</h3>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div className="flex justify-between py-2 border-b border-[#2C2419]/35">
                      <span className="text-[#A69D92]">Projects Managed</span>
                      <span className="font-mono text-[#F9F7F2] font-bold">{totalProjects}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-[#2C2419]/35">
                      <span className="text-[#A69D92]">Blog Articles Published</span>
                      <span className="font-mono text-[#F9F7F2] font-bold">{totalBlogs}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-[#2C2419]/35">
                      <span className="text-[#A69D92]">Client Testimonials</span>
                      <span className="font-mono text-[#F9F7F2] font-bold">{testimonials.length}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-[#A69D92]">Saved Custom Quotes</span>
                      <span className="font-mono text-[#F9F7F2] font-bold">{totalEstimatesCount}</span>
                    </div>

                    <div className="p-4 bg-[#E59500]/5 border border-[#E59500]/10 rounded-2xl space-y-2 mt-4">
                      <p className="font-bold text-[11px] text-[#E59500] uppercase font-mono">⚡ LIVE SYNCHRONIZATION</p>
                      <p className="text-[11px] text-[#A69D92] leading-relaxed">
                        Changes committed on this admin panel write instantly to standard client-side `localStorage`. Refresh the browser or share this page, and all updates remain perfectly preserved!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: PROJECTS */}
          {activeAdminTab === 'projects' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h3 className="font-bold text-base text-[#F9F7F2]">Portfolio Project Items</h3>
                  <p className="text-xs text-[#A69D92]">Add, edit, or remove entries in your custom responsive gallery grid.</p>
                </div>
                <button
                  onClick={() => setEditingProject({})}
                  className="px-4 py-2 bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer inline-flex items-center gap-1.5"
                >
                  <PlusCircle className="w-4 h-4" />
                  Add Project
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((proj) => (
                  <div key={proj.id} className="bg-[#231F17]/30 border border-[#2C2419] rounded-2xl overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="h-40 w-full relative bg-[#15120E]">
                        <img src={proj.image} alt={proj.title} className="w-full h-full object-cover grayscale" />
                        <span className="absolute top-3 left-3 bg-[#E59500] text-[#15120E] font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">
                          {proj.category}
                        </span>
                      </div>
                      <div className="p-5">
                        <h4 className="font-bold text-base text-[#F9F7F2] mb-1">{proj.title}</h4>
                        <p className="text-xs text-[#E59500] font-medium mb-3">{proj.subtitle}</p>
                        <p className="text-xs text-[#A69D92] line-clamp-3 leading-relaxed mb-4">{proj.description}</p>
                        
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {proj.tags.map((tg, idx) => (
                            <span key={idx} className="bg-[#15120E] text-[#A69D92] text-[9px] font-mono px-2 py-0.5 rounded border border-[#2C2419]">
                              {tg}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 gap-2 border-t border-[#2C2419]/40 pt-3">
                          {proj.stats?.map((st, idx) => (
                            <div key={idx} className="text-center">
                              <p className="text-[10px] text-[#E59500] font-bold font-mono">{st.value}</p>
                              <p className="text-[8px] text-[#6B6053] uppercase">{st.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-5 pt-0 flex justify-end gap-2">
                      <button
                        onClick={() => setEditingProject(proj)}
                        className="px-3 py-1.5 bg-[#231F17] hover:bg-[#2F2920] border border-[#2C2419] text-[#A69D92] hover:text-[#E59500] text-xs font-semibold rounded-lg cursor-pointer inline-flex items-center gap-1"
                      >
                        <Edit2 className="w-3 h-3" />
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete project "${proj.title}"?`)) {
                            const updated = projects.filter(p => p.id !== proj.id);
                            saveProjects(updated);
                          }
                        }}
                        className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/25 border border-red-500/15 text-red-400 text-xs font-semibold rounded-lg cursor-pointer inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: BLOG POSTS */}
          {activeAdminTab === 'blogs' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h3 className="font-bold text-base text-[#F9F7F2]">Published Blog Articles</h3>
                  <p className="text-xs text-[#A69D92]">Manage post content, thumbnails, metadata, and publish dates.</p>
                </div>
                <button
                  onClick={() => setEditingBlog({})}
                  className="px-4 py-2 bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer inline-flex items-center gap-1.5"
                >
                  <PlusCircle className="w-4 h-4" />
                  Add Article
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {blogs.map((blog) => (
                  <div key={blog.id} className="bg-[#231F17]/30 border border-[#2C2419] rounded-2xl overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="h-36 w-full relative bg-[#15120E]">
                        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover grayscale" />
                        <span className="absolute bottom-3 left-3 bg-[#E59500] text-[#15120E] font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                          {blog.category}
                        </span>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center gap-2 text-[9px] font-mono text-[#6B6053] mb-2">
                          <span>{blog.date}</span>
                          <span>•</span>
                          <span>By {blog.author}</span>
                        </div>
                        <h4 className="font-bold text-sm text-[#F9F7F2] leading-snug line-clamp-2">{blog.title}</h4>
                      </div>
                    </div>

                    <div className="p-4 pt-0 flex justify-end gap-2">
                      <button
                        onClick={() => setEditingBlog(blog)}
                        className="p-1.5 bg-[#231F17] hover:bg-[#2F2920] border border-[#2C2419] text-[#A69D92] hover:text-[#E59500] text-xs font-semibold rounded-lg cursor-pointer"
                        title="Edit Article"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete article "${blog.title}"?`)) {
                            const updated = blogs.filter(b => b.id !== blog.id);
                            saveBlogs(updated);
                          }
                        }}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500/25 border border-red-500/15 text-red-400 text-xs font-semibold rounded-lg cursor-pointer"
                        title="Delete Article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: TESTIMONIALS */}
          {activeAdminTab === 'testimonials' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h3 className="font-bold text-base text-[#F9F7F2]">Client Testimonials</h3>
                  <p className="text-xs text-[#A69D92]">Manage testimonials, ratings, star counts, and custom reviews.</p>
                </div>
                <button
                  onClick={() => setEditingTestimonial({})}
                  className="px-4 py-2 bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer inline-flex items-center gap-1.5"
                >
                  <PlusCircle className="w-4 h-4" />
                  Add Review
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {testimonials.map((test) => (
                  <div key={test.id} className="bg-[#231F17]/30 border border-[#2C2419] p-5 rounded-2xl flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-1 text-[#E59500]">
                          {[...Array(test.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="font-mono text-[9px] text-[#6B6053]">ID: #{test.id}</span>
                      </div>
                      <p className="text-xs text-[#A69D92] leading-relaxed italic mb-4">&ldquo;{test.quote}&rdquo;</p>
                      
                      <div className="flex items-center gap-3">
                        <img src={test.image} alt={test.author} className="w-9 h-9 rounded-full object-cover grayscale" />
                        <div>
                          <p className="text-xs font-bold text-[#F9F7F2]">{test.author}</p>
                          <p className="text-[10px] text-[#6B6053]">{test.role}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2 border-t border-[#2C2419]/30">
                      <button
                        onClick={() => setEditingTestimonial(test)}
                        className="px-2.5 py-1 bg-[#231F17] hover:bg-[#2F2920] border border-[#2C2419] text-[#A69D92] hover:text-[#E59500] text-[11px] font-semibold rounded-lg cursor-pointer inline-flex items-center gap-1"
                      >
                        <Edit2 className="w-3 h-3" /> Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete testimonial from "${test.author}"?`)) {
                            const updated = testimonials.filter(t => t.id !== test.id);
                            saveTestimonials(updated);
                          }
                        }}
                        className="px-2.5 py-1 bg-red-500/10 hover:bg-red-500/25 border border-red-500/15 text-red-400 text-[11px] font-semibold rounded-lg cursor-pointer inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 5: CLIENT INBOX */}
          {activeAdminTab === 'inquiries' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="font-bold text-base text-[#F9F7F2]">Client Inquiry Feed</h3>
                <p className="text-xs text-[#A69D92]">Read and reply to user messages and proposals captured through the Contact Form.</p>
              </div>

              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      !inq.read
                        ? 'bg-[#E59500]/5 border-[#E59500]/30 shadow-md shadow-[#E59500]/5'
                        : 'bg-[#231F17]/10 border-[#2C2419]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-bold text-sm text-[#F9F7F2]">{inq.name}</h4>
                          {!inq.read && (
                            <span className="bg-red-500/20 text-red-400 border border-red-500/20 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-full uppercase">
                              Unread Message
                            </span>
                          )}
                          <span className="bg-[#15120E] text-[#A69D92] text-[9px] font-mono px-2 py-0.5 rounded border border-[#2C2419]">
                            {inq.country}
                          </span>
                        </div>
                        <p className="text-xs text-[#6B6053] mt-1">{inq.email} | {inq.phone}</p>
                      </div>

                      <div className="text-right sm:text-right flex flex-col items-start sm:items-end gap-1">
                        <span className="text-[10px] font-mono text-[#A69D92]">{inq.date}</span>
                        <span className="text-[10px] font-mono text-[#E59500]">Service: {inq.service}</span>
                        <span className="text-[10px] font-mono text-[#F9F7F2]">Budget: {inq.budget}</span>
                      </div>
                    </div>

                    <div className="bg-[#15120E]/50 p-4 rounded-xl border border-[#2C2419]/50 mb-4">
                      <p className="text-xs text-[#A69D92] whitespace-pre-wrap leading-relaxed">{inq.message}</p>
                    </div>

                    <div className="flex justify-between items-center flex-wrap gap-3">
                      <div className="flex gap-2">
                        {!inq.read ? (
                          <button
                            onClick={() => {
                              const updated = inquiries.map(i => i.id === inq.id ? { ...i, read: true } : i);
                              saveInquiries(updated);
                            }}
                            className="px-3 py-1.5 bg-[#E59500]/15 hover:bg-[#E59500]/25 text-[#E59500] border border-[#E59500]/20 text-[11px] font-bold uppercase rounded-lg cursor-pointer flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Mark Read
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              const updated = inquiries.map(i => i.id === inq.id ? { ...i, read: false } : i);
                              saveInquiries(updated);
                            }}
                            className="px-3 py-1.5 bg-[#231F17] hover:bg-[#2F2920] text-[#A69D92] border border-[#2C2419] text-[11px] font-semibold rounded-lg cursor-pointer"
                          >
                            Mark Unread
                          </button>
                        )}

                        <button
                          onClick={async () => {
                            setReplyingToInquiry(inq);
                            setSimulatedReplyContent('');
                            setIsGeneratingReply(true);
                            try {
                              const draftPrompt = `You are Jenny Scott, a professional Product Designer based in California. Draft a professional email response to this prospective client inquiry:
Client Name: ${inq.name}
Email: ${inq.email}
Service Requested: ${inq.service}
Budget: ${inq.budget}
Client Message: "${inq.message}"

Maintain a warm, professional, collaborative, design-centered tone. Suggest scheduling a call. Keep it concise (under 150 words). Start with "Hi ${inq.name}, thanks for reaching out!" and sign off elegantly with "Best regards, Jenny Scott".`;
                              
                              const res = await fetch('/api/chat', {
                                method: 'POST',
                                headers: {'Content-Type': 'application/json'},
                                body: JSON.stringify({
                                  messages: [{role: 'user', content: draftPrompt}]
                                })
                              });
                              const data = await res.json();
                              setSimulatedReplyContent(data.content || data.text || 'Error generating response draft. Please try again.');
                            } catch (err) {
                              setSimulatedReplyContent("Hi " + inq.name + ",\n\nThanks for reaching out! I would love to collaborate on your " + inq.service + " project. Let me know if next Tuesday at 10 AM PST works for a quick design discovery Zoom call.\n\nBest regards,\nJenny Scott");
                            } finally {
                              setIsGeneratingReply(false);
                            }
                          }}
                          className="px-3 py-1.5 bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] text-[11px] font-bold uppercase rounded-lg cursor-pointer flex items-center gap-1"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Draft AI Response
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete inquiry from "${inq.name}"?`)) {
                            const updated = inquiries.filter(i => i.id !== inq.id);
                            saveInquiries(updated);
                          }
                        }}
                        className="px-3 py-1.5 bg-red-500/15 hover:bg-red-500/25 border border-red-500/20 text-red-400 text-[11px] font-bold uppercase rounded-lg cursor-pointer inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete Message
                      </button>
                    </div>
                  </div>
                ))}

                {inquiries.length === 0 && (
                  <div className="bg-[#231F17]/20 border border-[#2C2419] p-12 rounded-3xl text-center">
                    <Mail className="w-8 h-8 text-[#6B6053] mx-auto mb-3" />
                    <p className="text-xs text-[#A69D92]">No inquiries received yet. Keep up the good design!</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 6: CUSTOM SCOPE ESTIMATES */}
          {activeAdminTab === 'estimates' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-base text-[#F9F7F2]">Interactive Estimates Log</h3>
                  <p className="text-xs text-[#A69D92]">A secure registry of quotes generated dynamically by users using the interactive price calculator.</p>
                </div>
                {customEstimates.length > 0 && (
                  <button
                    onClick={() => {
                      if (confirm("Are you sure you want to clear all interactive estimates logs?")) {
                        saveEstimates([]);
                      }
                    }}
                    className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/25 border border-red-500/15 text-red-400 text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Clear All Logs
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {customEstimates.map((est) => (
                  <div key={est.id} className="bg-[#231F17]/30 border border-[#2C2419] p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#F9F7F2]">{est.platform} Design Scope</span>
                        <span className="bg-[#15120E] text-[#A69D92] text-[9px] font-mono px-2 py-0.5 rounded border border-[#2C2419]">
                          {est.screens} Screens
                        </span>
                        <span className="bg-[#E59500]/10 text-[#E59500] border border-[#E59500]/25 text-[9px] font-mono px-2 py-0.5 rounded">
                          {est.speed} speed
                        </span>
                      </div>
                      <p className="text-[11px] text-[#6B6053] font-mono">Recorded Date: {est.date}</p>
                    </div>

                    <div className="text-left sm:text-right flex items-center gap-4">
                      <div>
                        <p className="text-xs text-[#6B6053] uppercase font-mono tracking-wider">Estimated Price</p>
                        <p className="text-lg font-bold text-[#E59500] font-mono">${(est.estimatedPrice || 0).toLocaleString()}</p>
                      </div>
                      <button
                        onClick={() => {
                          if (confirm("Delete this estimate?")) {
                            const updated = customEstimates.filter(e => e.id !== est.id);
                            saveEstimates(updated);
                          }
                        }}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg border border-red-500/10 cursor-pointer"
                        title="Delete entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {customEstimates.length === 0 && (
                  <div className="bg-[#231F17]/20 border border-[#2C2419] p-12 rounded-3xl text-center">
                    <Calculator className="w-8 h-8 text-[#6B6053] mx-auto mb-3" />
                    <p className="text-xs text-[#A69D92]">No estimate logs recorded yet.</p>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    );
  };
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingForm(true);

    const newInquiry = {
      id: Date.now(),
      name: formState.name,
      email: formState.email,
      phone: formState.phone || 'Not provided',
      service: formState.service || 'Website Design',
      budget: formState.budget || 'Custom Budget',
      country: formState.country || 'USA',
      message: formState.message,
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
      read: false,
    };

    setTimeout(() => {
      const updated = [newInquiry, ...inquiries];
      saveInquiries(updated);
      setSubmittingForm(false);
      setFormSubmitted(true);
    }, 1200);
  };

  // Submit Chat Message
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMessage = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [...prev, {role: 'user', content: userMessage}]);
    setChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          messages: [...chatMessages, {role: 'user', content: userMessage}].map((msg) => ({
            role: msg.role === 'assistant' ? 'model' : 'user',
            content: msg.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch AI reply');
      }

      const data = await response.json();
      setChatMessages((prev) => [...prev, {role: 'assistant', content: data.content}]);
    } catch (error) {
      console.error(error);
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: "I'm having a slight difficulty connecting to my design center, but I'd absolutely love to collaborate with you. Send me a quick note in the Contact Form below!",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const filteredProjects = portfolioFilter === 'all' 
    ? currentProjects 
    : currentProjects.filter((p) => p.category === portfolioFilter);

  return (
    <div className="relative min-h-screen bg-[#15120E] text-[#F9F7F2] selection:bg-[#E59500] selection:text-[#15120E]">
      
      {/* HEADER NAVBAR */}
      <header id="header" className="sticky top-0 z-50 w-full transition-all duration-300 bg-[#15120E]/90 backdrop-blur-md border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="w-10 h-10 rounded-full bg-[#E59500] flex items-center justify-center font-bold text-[#15120E] text-xl">
              J
            </div>
            <span className="font-sans font-bold text-xl tracking-tight text-[#F9F7F2]">
              Jenny<span className="text-[#E59500]">.</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A69D92]">
            {['home', 'services', 'about', 'portfolio', 'pricing', 'blogs', 'faq'].map((section) => (
              <button
                key={section}
                onClick={() => handleNavClick(section)}
                className={`capitalize cursor-pointer hover:text-[#E59500] transition-colors relative py-2 ${
                  activeSection === section ? 'text-[#E59500]' : ''
                }`}
              >
                {section === 'faq' ? 'FAQs' : section === 'about' ? 'About Me' : section}
                {activeSection === section && (
                  <motion.span
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E59500]"
                    transition={{type: 'spring', stiffness: 380, damping: 30}}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Hire Me CTA Button & Admin Panel Access */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => {
                if (isAdminLoggedIn) {
                  setActiveSection('admin');
                } else {
                  setShowPasswordGate(true);
                }
              }}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all duration-300 ${
                activeSection === 'admin'
                  ? 'bg-[#E59500] text-[#15120E] border border-[#E59500]'
                  : 'bg-[#231F17] hover:bg-[#2F2920] text-[#A69D92] hover:text-[#E59500] border border-[#2C2419]'
              }`}
              title="Admin Panel"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin {isAdminLoggedIn && '✓'}</span>
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className="px-6 py-2.5 bg-transparent border border-[#E59500] text-[#E59500] rounded-full hover:bg-[#E59500] hover:text-[#15120E] transition-all duration-300 font-medium text-sm inline-flex items-center gap-2"
            >
              Hire Me
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#F9F7F2] hover:text-[#E59500] transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{opacity: 0, height: 0}}
              animate={{opacity: 1, height: 'auto'}}
              exit={{opacity: 0, height: 0}}
              className="md:hidden border-t border-[#2C2419] bg-[#15120E] px-4 py-6"
            >
              <div className="flex flex-col gap-4">
                {['home', 'services', 'about', 'portfolio', 'pricing', 'blogs', 'faq', 'contact'].map((section) => (
                  <button
                    key={section}
                    onClick={() => handleNavClick(section)}
                    className={`capitalize text-left text-lg font-medium py-2 border-b border-[#2C2419]/50 ${
                      activeSection === section ? 'text-[#E59500]' : 'text-[#A69D92]'
                    }`}
                  >
                    {section === 'faq' ? 'FAQs' : section === 'about' ? 'About Me' : section}
                  </button>
                ))}
                
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (isAdminLoggedIn) {
                      setActiveSection('admin');
                    } else {
                      setShowPasswordGate(true);
                    }
                  }}
                  className={`capitalize text-left text-lg font-semibold py-3 flex items-center gap-2 border-b border-[#2C2419]/50 ${
                    activeSection === 'admin' ? 'text-[#E59500]' : 'text-[#A69D92]'
                  }`}
                >
                  <Shield className="w-4 h-4 text-[#E59500]" />
                  <span>Admin Panel {isAdminLoggedIn && '✓'}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {activeSection === 'admin' ? (
        renderAdminDashboard()
      ) : (
        <>
          {/* HERO SECTION */}
          <section id="home" className="relative pt-8 pb-20 md:py-24 overflow-hidden border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Info */}
            <div className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1">
              <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-[#E59500] uppercase">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span>Product Designer based in USA</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1] text-[#F9F7F2]">
                I&apos;m <span className="text-[#E59500] relative">Jenny Scott</span>
              </h1>

              <p className="text-base text-[#A69D92] leading-relaxed">
                Designing elegant, high-converting interfaces by balancing perfect spacing, meticulous typography, and functional interaction principles.
              </p>

              {/* Badges / Ratings */}
              <div className="flex flex-wrap gap-3 mt-2">
                <div className="px-3 py-1.5 rounded-full bg-[#231F17] border border-[#3C3224] text-xs font-mono text-[#F9F7F2] flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-[#E59500] text-[#E59500]" />
                  <span>5.0 rating (350+ Reviews)</span>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-[#231F17] border border-[#3C3224] text-xs font-mono text-[#F9F7F2]">
                  ✦ UI/UX Architect
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <button
                  onClick={() => handleNavClick('portfolio')}
                  className="px-8 py-3.5 bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] font-semibold rounded-full shadow-lg shadow-[#E59500]/10 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Portfolio
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="px-8 py-3.5 bg-transparent border border-[#2C2419] hover:border-[#E59500] text-[#F9F7F2] hover:text-[#E59500] font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Hire me
                </button>
              </div>

              {/* Social links */}
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-[#2C2419]">
                <span className="text-xs font-mono text-[#6B6053]">FOLLOW ME ON:</span>
                <div className="flex items-center gap-2">
                  <a href="#" className="w-8 h-8 rounded-full bg-[#231F17] border border-[#3C3224]/50 flex items-center justify-center text-[#A69D92] hover:text-[#E59500] hover:border-[#E59500] transition-all"><Instagram className="w-4 h-4" /></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-[#231F17] border border-[#3C3224]/50 flex items-center justify-center text-[#A69D92] hover:text-[#E59500] hover:border-[#E59500] transition-all"><Linkedin className="w-4 h-4" /></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-[#231F17] border border-[#3C3224]/50 flex items-center justify-center text-[#A69D92] hover:text-[#E59500] hover:border-[#E59500] transition-all"><Github className="w-4 h-4" /></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-[#231F17] border border-[#3C3224]/50 flex items-center justify-center text-[#A69D92] hover:text-[#E59500] hover:border-[#E59500] transition-all"><Twitter className="w-4 h-4" /></a>
                </div>
              </div>
            </div>

            {/* Hero Middle Image */}
            <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
              <div className="relative w-72 h-96 sm:w-80 sm:h-[420px] rounded-[100px] border-4 border-[#3C3224] overflow-hidden bg-[#231F17] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
                  alt="Jenny Scott"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 hover:scale-100"
                />
                
                {/* Rotating Emblem Accent on the image container */}
                <div className="absolute -bottom-4 -right-4 bg-[#E59500] text-[#15120E] w-20 h-20 rounded-full flex items-center justify-center p-3 animate-[spin_20s_linear_infinite] shadow-lg">
                  <div className="text-[8px] font-mono font-bold tracking-widest text-center">
                    ✦ DESIGNER ✦ INNOVATOR ✦ DESIGNER
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Right Bullet Tags */}
            <div className="lg:col-span-3 flex flex-col gap-4 order-3">
              <div className="bg-[#231F17]/50 border border-[#2C2419] rounded-2xl p-5">
                <span className="text-[10px] font-mono text-[#E59500] tracking-wider uppercase block mb-2">✦ SPECIALTY</span>
                <p className="text-sm font-semibold text-[#F9F7F2] leading-tight mb-2">Highly Professional Product Designer with Great Creativity!</p>
                <p className="text-xs text-[#A69D92]">Committed to solving complex interface challenges through crisp, user-focused architectures.</p>
              </div>

              <div className="bg-[#231F17]/50 border border-[#2C2419] rounded-2xl p-5">
                <span className="text-[10px] font-mono text-[#A69D92] tracking-wider uppercase block mb-2">✦ RECENT DEPLOYS</span>
                <ul className="flex flex-col gap-2">
                  <li className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E59500]" />
                    <span className="text-[#F9F7F2] font-medium">Accentuate</span>
                    <span className="text-[#6B6053] font-mono">— SaaS Dashboard</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E59500]" />
                    <span className="text-[#F9F7F2] font-medium">Elevate</span>
                    <span className="text-[#6B6053] font-mono">— Mobile App</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E59500]" />
                    <span className="text-[#F9F7F2] font-medium">Innovative</span>
                    <span className="text-[#6B6053] font-mono">— Design System</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INFINITE MARQUEE */}
      <div className="w-full bg-[#E59500] text-[#15120E] py-4 overflow-hidden select-none border-y border-[#3C3224]">
        <div className="flex whitespace-nowrap gap-12 font-bold text-lg tracking-widest uppercase font-mono animate-[marquee_25s_linear_infinite]">
          <span>UI/UX Design ✦</span>
          <span>Website Design ✦</span>
          <span>SaaS Dashboard Design ✦</span>
          <span>Wireframing & Prototyping ✦</span>
          <span>Mobile Applications ✦</span>
          <span>Design Systems ✦</span>
          <span>Frontend Architecture ✦</span>
          <span>UI/UX Design ✦</span>
          <span>Website Design ✦</span>
          <span>SaaS Dashboard Design ✦</span>
          <span>Wireframing & Prototyping ✦</span>
          <span>Mobile Applications ✦</span>
          <span>Design Systems ✦</span>
          <span>Frontend Architecture ✦</span>
        </div>
      </div>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 md:py-28 bg-[#1A1510] border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#E59500] uppercase block mb-3">✦ MY SERVICES</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F9F7F2]">
                How I Bring <span className="text-[#E59500]">Ideas to Life</span>
              </h2>
            </div>
            <button
              onClick={() => handleNavClick('contact')}
              className="px-6 py-3 bg-[#E59500] text-[#15120E] font-semibold rounded-full hover:bg-[#F1A417] transition-all text-sm inline-flex items-center gap-2 cursor-pointer self-start md:self-auto"
            >
              Start A Project
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Service Accordion Interface */}
          <div className="flex flex-col gap-4 max-w-4xl mx-auto">
            
            {[
              {
                id: 0,
                num: "01",
                title: "UI/UX Design",
                desc: "Crafting extremely intuitive user interfaces and user flows built entirely on research, journey mapping, and robust information architecture. We model layouts that minimize friction and keep users engaged.",
                highlights: ["User Persona Analysis", "Customer Journey Maps", "Information Architecture", "Figma High-Fidelity Design"],
              },
              {
                id: 1,
                num: "02",
                title: "Website Design",
                desc: "Designing modern, blazing fast, and highly conversions-optimized websites focused on aesthetics, readability, and mobile responsiveness. We engineer layouts that balance commercial goals with creative artistry.",
                highlights: ["High-Impact Landing Pages", "Responsive Web Design", "Typography Hierarchy", "Custom Visual Assets"],
              },
              {
                id: 2,
                num: "03",
                title: "Application Design",
                desc: "Creating powerful smartphone application interfaces that adhere strictly to Apple Human Interface Guidelines and Google Material Design. Creating visual clarity on small screen footprints.",
                highlights: ["iOS & Android Layouts", "Interactive Prototyping", "Micro-interactions", "Developer Spec handoff"],
              },
              {
                id: 3,
                num: "04",
                title: "Dashboard Design",
                desc: "Configuring dense SaaS administration dashboards with visual analytical systems. Translating raw telemetry, data streams, and massive tabular metrics into clear and interactive charts.",
                highlights: ["Bento Grid Analytics", "Data Visualizations", "Dark Mode Layouts", "Tailored CRM workspaces"],
              },
              {
                id: 4,
                num: "05",
                title: "Wireframing & Prototyping",
                desc: "Building interactive, clickable mockups that allow you to preview design flows, button events, and transitions before writing a single line of backend/frontend code.",
                highlights: ["Low-Fidelity Sketching", "Figma Clickable Prototypes", "User Testing Audits", "Flow Diagnostics"],
              },
            ].map((service) => {
              const isExpanded = expandedService === service.id;
              return (
                <div
                  key={service.id}
                  className={`border border-[#2C2419] rounded-2xl overflow-hidden transition-all duration-300 ${
                    isExpanded ? 'bg-[#231F17] border-[#E59500]' : 'bg-[#231F17]/30 hover:border-[#3C3224]'
                  }`}
                >
                  {/* Header row */}
                  <button
                    onClick={() => setExpandedService(isExpanded ? -1 : service.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-6">
                      <span className="font-mono text-xs text-[#E59500] font-bold">{service.num}</span>
                      <h3 className="text-xl font-semibold text-[#F9F7F2] tracking-tight">{service.title}</h3>
                    </div>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                      isExpanded ? 'bg-[#E59500] border-[#E59500] text-[#15120E] rotate-180' : 'border-[#2C2419] text-[#A69D92]'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Expanded block */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{height: 0, opacity: 0}}
                        animate={{height: 'auto', opacity: 1}}
                        exit={{height: 0, opacity: 0}}
                        transition={{duration: 0.3}}
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-[#2C2419]/50 flex flex-col md:grid md:grid-cols-12 gap-6 items-start">
                          <p className="text-sm text-[#A69D92] leading-relaxed md:col-span-7">
                            {service.desc}
                          </p>
                          <div className="md:col-span-5 w-full bg-[#15120E]/50 rounded-xl p-4 border border-[#2C2419]/30">
                            <span className="text-[10px] font-mono text-[#E59500] tracking-wider uppercase block mb-3">✦ WHAT WE DELIVER</span>
                            <ul className="grid grid-cols-1 gap-2">
                              {service.highlights.map((h, i) => (
                                <li key={i} className="flex items-center gap-2 text-xs text-[#F9F7F2]">
                                  <Check className="w-3.5 h-3.5 text-[#E59500]" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="py-20 md:py-28 bg-[#15120E] border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Image Accent */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative">
                <div className="w-72 h-96 sm:w-80 sm:h-96 rounded-3xl bg-[#E59500] overflow-hidden p-3 shadow-2xl">
                  <div className="w-full h-full rounded-2xl overflow-hidden bg-[#231F17] relative">
                    <img
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800"
                      alt="About Jenny"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale brightness-90 hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                {/* Float badges */}
                <div className="absolute -top-4 -left-4 bg-[#231F17] border border-[#E59500] px-4 py-2 rounded-xl text-center shadow-lg">
                  <p className="text-xl font-bold text-[#E59500]">16+</p>
                  <p className="text-[9px] font-mono text-[#A69D92] tracking-wider uppercase">Years Exp</p>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-[#231F17] border border-[#3C3224] px-4 py-3 rounded-xl shadow-lg">
                  <p className="text-xs font-mono text-[#F9F7F2]">✦ Design Excellence</p>
                </div>
              </div>
            </div>

            {/* Right Information */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-xs font-mono tracking-widest text-[#E59500] uppercase block">✦ ABOUT ME</span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F9F7F2]">
                Who is <span className="text-[#E59500]">Jenny Scott?</span>
              </h2>

              <p className="text-sm text-[#A69D92] leading-relaxed">
                Hi, I am Jenny, a modern Product Designer. Over the past 16 years, I have collaborated with early stage startups and global tech brands to craft usable interfaces, scalable design systems, and robust websites that customers love.
              </p>
              
              <p className="text-sm text-[#A69D92] leading-relaxed">
                I believe that good design is quiet, consistent, and exceptionally spaced. By keeping layouts clean and emphasizing elegant typography pairings, we elevate visual perception and directly improve conversion metrics.
              </p>

              {/* Signature simulation */}
              <div className="py-2">
                <span className="font-serif italic text-2xl text-[#E59500] tracking-wide block font-semibold">
                  Jenny Scott
                </span>
                <span className="text-[10px] font-mono text-[#6B6053]">Product Designer & UI Consultant</span>
              </div>

              {/* Stats bento grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                {[
                  {value: "250+", label: "Successful Projects"},
                  {value: "25+", label: "Industry Partners"},
                  {value: "150+", label: "Happy Customers"},
                  {value: "16+", label: "Years Experience"},
                ].map((stat, i) => (
                  <div key={i} className="bg-[#231F17]/40 border border-[#2C2419] rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#E59500]">{stat.value}</p>
                    <p className="text-[10px] font-mono text-[#A69D92] mt-1 leading-tight uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* DESIGN TOOLS SUBSECTION */}
          <div className="mt-24 pt-16 border-t border-[#2C2419]">
            <div className="text-center mb-12">
              <span className="text-xs font-mono tracking-widest text-[#A69D92] uppercase block mb-2">✦ WORKSPACE STACK</span>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F9F7F2]">
                Exploring the <span className="text-[#E59500]">Tools Behind</span> My Designs
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                {name: "Figma", desc: "Collaborative UI/UX Design", badge: "Best", bg: "bg-[#F24E1E]/10 border-[#F24E1E]/30 text-[#F24E1E]"},
                {name: "Sketch", desc: "Vector Design Workspace", badge: "Best", bg: "bg-[#FDB300]/10 border-[#FDB300]/30 text-[#FDB300]"},
                {name: "Photoshop", desc: "Asset & Raster Manipulation", badge: "", bg: "bg-[#31A8FF]/10 border-[#31A8FF]/30 text-[#31A8FF]"},
                {name: "Webflow", desc: "Interactive Visual Layouts", badge: "", bg: "bg-[#4353FF]/10 border-[#4353FF]/30 text-[#4353FF]"},
                {name: "Storybook", desc: "Component Architecture", badge: "", bg: "bg-[#FF4785]/10 border-[#FF4785]/30 text-[#FF4785]"},
                {name: "InVision", desc: "Interactive Mockups", badge: "", bg: "bg-[#FF3366]/10 border-[#FF3366]/30 text-[#FF3366]"},
              ].map((tool, i) => (
                <div
                  key={i}
                  className="bg-[#231F17]/30 border border-[#2C2419] rounded-2xl p-5 hover:border-[#E59500] hover:bg-[#231F17]/70 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold ${tool.bg}`}>
                        {tool.name}
                      </div>
                      {tool.badge && (
                        <span className="bg-[#E59500] text-[#15120E] text-[9px] font-bold uppercase font-mono px-1.5 py-0.5 rounded">
                          {tool.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#A69D92] leading-snug group-hover:text-[#F9F7F2] transition-colors">
                      {tool.desc}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-end text-[#6B6053] group-hover:text-[#E59500] transition-colors">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="py-20 md:py-28 bg-[#1A1510] border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#E59500] uppercase block mb-3">✦ MY PORTFOLIO</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F9F7F2]">
                Let&apos;s Have a <span className="text-[#E59500]">Look at My Portfolio</span>
              </h2>
            </div>
            
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                {id: 'all', label: 'All'},
                {id: 'web', label: 'Web Design'},
                {id: 'ui-ux', label: 'UI/UX Design'},
                {id: 'app', label: 'App Design'},
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setPortfolioFilter(tab.id as any)}
                  className={`px-5 py-2 rounded-full font-medium text-xs tracking-wide transition-all cursor-pointer ${
                    portfolioFilter === tab.id
                      ? 'bg-[#E59500] text-[#15120E]'
                      : 'bg-[#231F17] text-[#A69D92] border border-[#2C2419] hover:border-[#3C3224]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Portfolio Dynamic Grid */}
          <div className="flex flex-col gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{opacity: 0, y: 30}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, scale: 0.95}}
                  transition={{duration: 0.4}}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#231F17]/30 border border-[#2C2419] rounded-3xl p-6 sm:p-8 hover:border-[#E59500]/50 transition-colors duration-300 ${
                    idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Info block */}
                  <div className={`lg:col-span-5 flex flex-col gap-5 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-2.5 py-1 rounded bg-[#15120E] text-[#E59500] font-mono text-[10px]">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xs font-mono text-[#A69D92] uppercase tracking-wider">{project.title}</h3>
                    <h4 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F9F7F2]">{project.subtitle}</h4>
                    <p className="text-sm text-[#A69D92] leading-relaxed">{project.description}</p>

                    {/* Metric Stats inside portfolio cards */}
                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#2C2419]">
                      {project.stats.map((st, i) => (
                        <div key={i} className="text-left">
                          <p className="text-[#E59500] text-lg font-bold">{st.value}</p>
                          <p className="text-[10px] font-mono text-[#6B6053] uppercase">{st.label}</p>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => handleNavClick('contact')}
                      className="mt-4 self-start flex items-center gap-2 text-sm font-semibold text-[#E59500] hover:text-[#F9F7F2] transition-colors group cursor-pointer"
                    >
                      <span>Inquire about similar setup</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  {/* Image block */}
                  <div className={`lg:col-span-7 rounded-2xl overflow-hidden bg-[#15120E] border border-[#2C2419] h-64 sm:h-96 relative group cursor-pointer ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* View overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[#E59500] text-[#15120E] flex items-center justify-center shadow-lg">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* JOURNEY SECTION */}
      <section className="py-20 bg-[#15120E] border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-widest text-[#E59500] uppercase block mb-2">✦ EDUCATION & WORK</span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F9F7F2]">
              My Academic and <span className="text-[#E59500]">Professional Journey</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Education column */}
            <div className="bg-[#231F17]/30 border border-[#2C2419] rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-8 border-b border-[#2C2419] pb-4">
                <div className="w-10 h-10 rounded-full bg-[#E59500]/10 border border-[#E59500]/30 flex items-center justify-center text-[#E59500]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#F9F7F2]">My Education</h3>
              </div>

              <div className="flex flex-col gap-8 relative pl-6 border-l border-[#2C2419]">
                {[
                  {
                    school: "Harmony Institute",
                    degree: "Master in Visual Arts",
                    period: "2012 - 2014",
                    desc: "Advanced visual aesthetics, cognitive psychology of user behavior, and structural color mapping systems.",
                  },
                  {
                    school: "Aurora Academy",
                    degree: "Bachelor in Visual Arts",
                    period: "2008 - 2012",
                    desc: "Fundamental typography structure, traditional layout design, responsive web grids, and spatial distribution.",
                  },
                  {
                    school: "Crystalsbrook High",
                    degree: "High School Graduation",
                    period: "2004 - 2008",
                    desc: "Introductory web layout creation, vector illustration, and early computer design courses.",
                  },
                ].map((edu, i) => (
                  <div key={i} className="relative group">
                    {/* Bullet pointer */}
                    <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-[#E59500] border-2 border-[#15120E] group-hover:scale-125 transition-transform" />
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h4 className="text-lg font-bold text-[#F9F7F2]">{edu.school}</h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#15120E] text-xs font-mono text-[#E59500] border border-[#2C2419]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#A69D92] mb-1">{edu.degree}</p>
                    <p className="text-xs text-[#6B6053] leading-relaxed">{edu.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience column */}
            <div className="bg-[#231F17]/30 border border-[#2C2419] rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-8 border-b border-[#2C2419] pb-4">
                <div className="w-10 h-10 rounded-full bg-[#E59500]/10 border border-[#E59500]/30 flex items-center justify-center text-[#E59500]">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#F9F7F2]">Work Experience</h3>
              </div>

              <div className="flex flex-col gap-8 relative pl-6 border-l border-[#2C2419]">
                {[
                  {
                    company: "Insightlancer",
                    role: "Senior Product Designer",
                    period: "2018 - 2024",
                    desc: "Led a design team of 4. Overseeing UX strategy, responsive design deployment, and full design system scaling for major SaaS products.",
                  },
                  {
                    company: "HG Graphics",
                    role: "Product Designer",
                    period: "2016 - 2018",
                    desc: "Crafted interactive components and optimized checkout funnel flows, causing a 20% conversion bump on client web portals.",
                  },
                  {
                    company: "Self-Employed",
                    role: "Freelance Web Designer",
                    period: "2014 - 2016",
                    desc: "Consulted on creative layout structure, custom corporate branding, and mobile designs for worldwide startups.",
                  },
                ].map((exp, i) => (
                  <div key={i} className="relative group">
                    {/* Bullet pointer */}
                    <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-[#E59500] border-2 border-[#15120E] group-hover:scale-125 transition-transform" />
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h4 className="text-lg font-bold text-[#F9F7F2]">{exp.company}</h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#15120E] text-xs font-mono text-[#E59500] border border-[#2C2419]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#A69D92] mb-1">{exp.role}</p>
                    <p className="text-xs text-[#6B6053] leading-relaxed">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* AWARDS ROW */}
          <div className="mt-20 pt-16 border-t border-[#2C2419] text-center">
            <span className="text-xs font-mono tracking-widest text-[#6B6053] uppercase block mb-4">✦ ACHIEVEMENT AWARDS</span>
            <h3 className="text-2xl font-bold text-[#F9F7F2] mb-12">My Award-Winning Design Journey</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {name: "Design Excellence Award", date: "2022", org: "Awwwards UI", score: "9.8/10"},
                {name: "Design Whisperer Award", date: "2020", org: "CSS Design League", score: "Gold Badge"},
                {name: "Creative Design Award", date: "2018", org: "UX Academy USA", score: "First Place"},
              ].map((award, i) => (
                <div key={i} className="bg-[#231F17]/40 border border-[#2C2419] p-6 rounded-2xl flex items-center gap-4 text-left hover:border-[#E59500]/50 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-[#E59500]/10 flex items-center justify-center text-[#E59500] border border-[#E59500]/20 shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#E59500] tracking-widest uppercase">{award.org} ({award.date})</span>
                    <h4 className="font-bold text-sm text-[#F9F7F2] mt-0.5">{award.name}</h4>
                    <p className="text-xs text-[#6B6053] mt-1">Recognized for premium usability standards & {award.score}.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* DESIGN WORK PROCESS */}
      <section className="py-20 md:py-28 bg-[#1A1510] border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-widest text-[#E59500] uppercase block mb-2">✦ WORKFLOW PRINCIPLE</span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F9F7F2]">
              The Way I <span className="text-[#E59500]">Design Experiences</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Research & Analysis",
                desc: "Understanding target demographic goals, running usability audits, and analyzing leading competitor structures.",
              },
              {
                step: "02",
                title: "Plan & Strategies",
                desc: "Assembling structural sitemaps, building clear user journey charts, and sketching low-fidelity wireframes.",
              },
              {
                step: "03",
                title: "Design & Prototypes",
                desc: "Creating high-fidelity UI designs in Figma. Laying down design tokens, styles, and clickable interactive flows.",
              },
              {
                step: "04",
                title: "Refine & Deliver",
                desc: "Conducting user tests, correcting alignment spacing, compiling full documentation, and developer handoff.",
              },
            ].map((proc, i) => (
              <div key={i} className="bg-[#231F17]/30 border border-[#2C2419] rounded-2xl p-6 relative hover:border-[#E59500] transition-colors duration-300">
                <span className="text-4xl font-black font-mono text-[#E59500]/25 absolute top-4 right-4">{proc.step}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#E59500] block mb-4" />
                <h3 className="text-lg font-bold text-[#F9F7F2] tracking-tight mb-2">{proc.title}</h3>
                <p className="text-xs text-[#A69D92] leading-relaxed">{proc.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PRICING MODEL SECTION */}
      <section id="pricing" className="py-20 md:py-28 bg-[#15120E] border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-widest text-[#E59500] uppercase block mb-2">✦ TRANSPARENT FEES</span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F9F7F2]">
              My Simple <span className="text-[#E59500]">Pricing Model</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Hourly card */}
            <div className="lg:col-span-4 bg-[#231F17]/40 border border-[#2C2419] rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#E59500]/50 transition-all duration-300">
              <div>
                <span className="text-xs font-mono text-[#A69D92] tracking-wider uppercase block mb-2">✦ TASK OR SHORT WORK</span>
                <h3 className="text-xl font-bold text-[#F9F7F2] mb-4">Hourly Plan</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold text-[#E59500]">$60</span>
                  <span className="text-[#A69D92] font-mono text-sm">/ Hour</span>
                </div>

                <ul className="flex flex-col gap-3 border-t border-[#2C2419] pt-6 mb-8 text-xs text-[#A69D92]">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Flexible Hour Allocation</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Task-based Project Delivery</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Fully Layered Figma Sources</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Daily Slack Progress Update</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Full Commercial License</li>
                </ul>
              </div>

              <button
                onClick={() => handleNavClick('contact')}
                className="w-full py-3 rounded-full border border-[#2C2419] hover:border-[#E59500] text-[#F9F7F2] hover:text-[#E59500] text-xs font-bold uppercase transition-all tracking-wide cursor-pointer text-center"
              >
                Inquire Hourly
              </button>
            </div>

            {/* Monthly subscription card */}
            <div className="lg:col-span-4 bg-[#231F17] border-2 border-[#E59500] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E59500] text-[#15120E] text-[10px] font-black uppercase font-mono px-3 py-1 rounded-full tracking-wider">
                Most Popular
              </div>

              <div>
                <div className="flex items-center justify-between mb-2 mt-2">
                  <span className="text-xs font-mono text-[#E59500] tracking-wider uppercase block">✦ RETAINER PLAN</span>
                  <span className="text-[10px] font-mono font-bold text-[#E59500]">Save 15%</span>
                </div>
                <h3 className="text-xl font-bold text-[#F9F7F2] mb-4">Monthly Subscription</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold text-[#E59500]">$9,600</span>
                  <span className="text-[#A69D92] font-mono text-sm">/ Month</span>
                </div>

                <ul className="flex flex-col gap-3 border-t border-[#2C2419] pt-6 mb-8 text-xs text-[#A69D92]">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Unlimited Design Requests</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Daily High-Quality Deliveries</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Active Design Consultation</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Prioritized Slack Support</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Premium Collaboration Workflow</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E59500]" /> Perfect Design Consistency</li>
                </ul>
              </div>

              <button
                onClick={() => handleNavClick('contact')}
                className="w-full py-3 rounded-full bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] text-xs font-bold uppercase transition-all tracking-wide cursor-pointer text-center"
              >
                Inquire Subscription
              </button>
            </div>

            {/* Custom Quote interactive estimator */}
            <div className="lg:col-span-4 bg-[#231F17]/40 border border-[#2C2419] rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#E59500]/50 transition-all duration-300">
              <div>
                <span className="text-xs font-mono text-[#A69D92] tracking-wider uppercase block mb-2">✦ INTERACTIVE</span>
                <h3 className="text-xl font-bold text-[#F9F7F2] mb-4">Interactive Estimator</h3>
                <p className="text-xs text-[#A69D92] mb-6 leading-relaxed">Select details to preview an immediate estimation for a fixed-price project contract.</p>

                {/* Estimator Options */}
                <div className="flex flex-col gap-4 border-t border-[#2C2419] pt-4 mb-6">
                  
                  {/* Scope Selector */}
                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-2">PROJECT TARGET</label>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {[
                        {id: 'landing', label: 'Landing Page'},
                        {id: 'full-web', label: 'Full Website'},
                        {id: 'mobile', label: 'Mobile App'},
                        {id: 'dashboard', label: 'Dashboard'},
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setQuotePlatform(t.id as any)}
                          className={`py-1.5 px-2 rounded-lg font-medium border text-center transition-all cursor-pointer ${
                            quotePlatform === t.id
                              ? 'bg-[#E59500]/10 border-[#E59500] text-[#E59500]'
                              : 'bg-[#15120E]/50 border-[#2C2419] text-[#A69D92] hover:border-[#3C3224]'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Page Range slider */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase">TOTAL SCREENS/PAGES</label>
                      <span className="text-xs font-mono text-[#E59500] font-bold">{quotePages} screens</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={25}
                      value={quotePages}
                      onChange={(e) => setQuotePages(parseInt(e.target.value))}
                      className="w-full accent-[#E59500] bg-[#15120E] h-1.5 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Delivery Speed */}
                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-2">DELIVERY PRIORITY</label>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button
                        onClick={() => setQuoteSpeed('standard')}
                        className={`py-1.5 px-2 rounded-lg font-medium border text-center transition-all cursor-pointer ${
                          quoteSpeed === 'standard'
                            ? 'bg-[#E59500]/10 border-[#E59500] text-[#E59500]'
                            : 'bg-[#15120E]/50 border-[#2C2419] text-[#A69D92]'
                        }`}
                      >
                        Standard (3-4 wks)
                      </button>
                      <button
                        onClick={() => setQuoteSpeed('express')}
                        className={`py-1.5 px-2 rounded-lg font-medium border text-center transition-all cursor-pointer ${
                          quoteSpeed === 'express'
                            ? 'bg-[#E59500]/10 border-[#E59500] text-[#E59500]'
                            : 'bg-[#15120E]/50 border-[#2C2419] text-[#A69D92]'
                        }`}
                      >
                        Express (1-2 wks)
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* Estimate Output */}
              <div className="bg-[#15120E]/80 border border-[#2C2419] p-4 rounded-2xl">
                <span className="text-[9px] font-mono text-[#A69D92] tracking-wider uppercase block">ESTIMATED FIXED COST</span>
                <p className="text-3xl font-extrabold text-[#E59500] mt-1">${estimatedPrice.toLocaleString()}</p>
                <button
                  onClick={() => {
                    const newEst = {
                      id: Date.now(),
                      platform: quotePlatform,
                      screens: quotePages,
                      speed: quoteSpeed,
                      estimatedPrice: estimatedPrice,
                      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
                    };
                    saveEstimates([newEst, ...customEstimates]);
                    
                    setFormState((prev) => ({
                      ...prev,
                      budget: `$${estimatedPrice.toLocaleString()}+`,
                      message: `Hi Jenny, I estimated a custom price of $${estimatedPrice.toLocaleString()} using your online Interactive Estimator for a ${quotePlatform} project containing ${quotePages} screens with ${quoteSpeed} speed. I would love to talk about starting!`,
                    }));
                    handleNavClick('contact');
                  }}
                  className="w-full py-2.5 mt-3 rounded-xl bg-[#E59500] text-[#15120E] text-xs font-bold uppercase tracking-wide cursor-pointer text-center"
                >
                  Apply Estimate to Form
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-20 bg-[#1A1510] border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Rating summary left */}
            <div className="lg:col-span-4 bg-[#231F17]/50 border border-[#2C2419] rounded-3xl p-6 sm:p-8 text-center flex flex-col justify-center items-center gap-4">
              <h3 className="text-5xl font-black text-[#E59500]">4.9</h3>
              <div className="flex items-center gap-1 text-[#E59500]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-xs font-mono text-[#F9F7F2] tracking-wider uppercase">1,200+ Reviews</p>
              <p className="text-xs text-[#A69D92] leading-relaxed">Trusted experiences and ratings shared voluntarily by global partners.</p>
              
              {/* Overlapping avatar preview */}
              <div className="flex -space-x-3 overflow-hidden mt-2">
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-[#231F17]" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-[#231F17]" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" alt="" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-[#231F17]" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="" />
              </div>
            </div>

            {/* Testimonials Slider block right */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <span className="text-xs font-mono tracking-widest text-[#E59500] uppercase block">✦ TESTIMONIALS</span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F9F7F2]">
                What Clients Say <span className="text-[#E59500]">About My Work</span>
              </h2>

              {/* Testimonial Display Area */}
              <div className="min-h-56 relative bg-[#231F17]/30 border border-[#2C2419] rounded-3xl p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {currentTestimonials.length > 0 && (
                    <motion.div
                      key={currentTestimonial}
                      initial={{opacity: 0, x: 20}}
                      animate={{opacity: 1, x: 0}}
                      exit={{opacity: 0, x: -20}}
                      transition={{duration: 0.3}}
                      className="flex flex-col gap-4"
                    >
                      {(() => {
                        const testimonial = currentTestimonials[currentTestimonial] || currentTestimonials[0] || DEFAULT_TESTIMONIALS[0];
                        return (
                          <>
                            <div className="flex items-center gap-1 text-[#E59500]">
                              {[...Array(testimonial.rating || 5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-current" />
                              ))}
                            </div>

                            <p className="text-sm text-[#A69D92] leading-relaxed italic">
                              &ldquo;{testimonial.quote}&rdquo;
                            </p>

                            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[#2C2419]/50">
                              <img
                                src={testimonial.image}
                                alt={testimonial.author}
                                className="w-10 h-10 rounded-full object-cover grayscale"
                              />
                              <div>
                                <p className="text-sm font-bold text-[#F9F7F2]">{testimonial.author}</p>
                                <p className="text-xs text-[#6B6053]">{testimonial.role}</p>
                              </div>
                            </div>
                          </>
                        );
                      })()}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Slider Arrows */}
              <div className="flex items-center justify-end gap-3 mt-2">
                <button
                  onClick={() => setCurrentTestimonial((prev) => (prev === 0 ? currentTestimonials.length - 1 : prev - 1))}
                  className="w-10 h-10 rounded-full border border-[#2C2419] flex items-center justify-center text-[#A69D92] hover:text-[#E59500] hover:border-[#E59500] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentTestimonial((prev) => (prev === currentTestimonials.length - 1 ? 0 : prev + 1))}
                  className="w-10 h-10 rounded-full border border-[#2C2419] flex items-center justify-center text-[#A69D92] hover:text-[#E59500] hover:border-[#E59500] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* LATEST BLOGS */}
      <section id="blogs" className="py-20 md:py-28 bg-[#15120E] border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#E59500] uppercase block mb-2">✦ RECENT POSTS</span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F9F7F2]">
                Insights from <span className="text-[#E59500]">My Blogs</span>
              </h2>
            </div>
            <button
              onClick={() => handleNavClick('contact')}
              className="px-6 py-2.5 bg-transparent border border-[#2C2419] hover:border-[#E59500] text-[#F9F7F2] hover:text-[#E59500] rounded-full text-xs font-bold uppercase transition-all tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              View All Blogs
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {currentBlogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-[#231F17]/30 border border-[#2C2419] rounded-2xl overflow-hidden hover:border-[#E59500]/50 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="h-48 w-full bg-[#15120E] overflow-hidden relative">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
                    />
                    <span className="absolute bottom-3 left-3 bg-[#E59500] text-[#15120E] font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                      {blog.category}
                    </span>
                  </div>

                  {/* Body info */}
                  <div className="p-5">
                    <div className="flex items-center gap-4 text-[10px] font-mono text-[#6B6053] mb-3">
                      <span>{blog.date}</span>
                      <span>•</span>
                      <span>By {blog.author}</span>
                    </div>

                    <h3 className="text-base font-bold text-[#F9F7F2] tracking-tight line-clamp-2 leading-snug group-hover:text-[#E59500] transition-colors">
                      {blog.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => handleNavClick('contact')}
                    className="text-xs font-semibold text-[#E59500] hover:text-[#F9F7F2] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    Read Full Article
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT ME SECTION */}
      <section id="contact" className="py-20 md:py-28 bg-[#1A1510] border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Form Column Left */}
            <div className="lg:col-span-7 bg-[#231F17]/30 border border-[#2C2419] rounded-3xl p-6 sm:p-8">
              <span className="text-xs font-mono tracking-widest text-[#E59500] uppercase block mb-2">✦ WORK WITH ME</span>
              <h2 className="text-3xl font-semibold tracking-tight text-[#F9F7F2] mb-6">
                Let&apos;s Talk for Your <span className="text-[#E59500]">Next Projects</span>
              </h2>

              {!formSubmitted ? (
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1.5">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                        placeholder="e.g. John Doe"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#15120E] border border-[#2C2419] focus:border-[#E59500] text-sm text-[#F9F7F2] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1.5">Email *</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                        placeholder="e.g. name@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#15120E] border border-[#2C2419] focus:border-[#E59500] text-sm text-[#F9F7F2] outline-none transition-colors"
                      />
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1.5">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({...formState, phone: e.target.value})}
                        placeholder="e.g. +1 123-456-7890"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#15120E] border border-[#2C2419] focus:border-[#E59500] text-sm text-[#F9F7F2] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1.5">I&apos;m interested in *</label>
                      <select
                        value={formState.service}
                        onChange={(e) => setFormState({...formState, service: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#15120E] border border-[#2C2419] focus:border-[#E59500] text-sm text-[#F9F7F2] outline-none transition-colors"
                      >
                        <option>Website Design</option>
                        <option>UI/UX Design</option>
                        <option>Application Design</option>
                        <option>Dashboard Design</option>
                        <option>Wireframing & Prototyping</option>
                      </select>
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1.5">Budget Range</label>
                      <select
                        value={formState.budget}
                        onChange={(e) => setFormState({...formState, budget: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#15120E] border border-[#2C2419] focus:border-[#E59500] text-sm text-[#F9F7F2] outline-none transition-colors"
                      >
                        <option>$1,000 - $5,000</option>
                        <option>$5,000 - $10,000</option>
                        <option>$10,000 - $25,000</option>
                        <option>$25,000+</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1.5">Country</label>
                      <input
                        type="text"
                        value={formState.country}
                        onChange={(e) => setFormState({...formState, country: e.target.value})}
                        placeholder="e.g. United States"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#15120E] border border-[#2C2419] focus:border-[#E59500] text-sm text-[#F9F7F2] outline-none transition-colors"
                      />
                    </div>

                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1.5">Your Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      placeholder="Hi Jenny, I would love to talk about design updates for our platform..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#15120E] border border-[#2C2419] focus:border-[#E59500] text-sm text-[#F9F7F2] outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingForm}
                    className="w-full py-3.5 mt-2 rounded-xl bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] font-bold uppercase transition-all tracking-wide cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submittingForm ? 'Sending Message...' : 'Send Message'}
                    <Send className="w-4 h-4" />
                  </button>

                </form>
              ) : (
                <motion.div
                  initial={{opacity: 0, scale: 0.95}}
                  animate={{opacity: 1, scale: 1}}
                  className="bg-[#15120E]/50 border border-[#E59500] rounded-2xl p-8 text-center flex flex-col items-center gap-4"
                >
                  <CheckCircle className="w-16 h-16 text-[#E59500] animate-bounce" />
                  <h3 className="text-xl font-bold text-[#F9F7F2]">Message Sent Successfully!</h3>
                  <p className="text-sm text-[#A69D92] leading-relaxed max-w-md">
                    Thank you, <span className="text-[#E59500] font-semibold">{formState.name}</span>. I have received your request for <span className="text-[#F9F7F2] font-semibold">{formState.service}</span> under budget <span className="text-[#F9F7F2] font-semibold">{formState.budget}</span> and will reach out to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormState({
                        name: '',
                        email: '',
                        phone: '',
                        service: 'Website Design',
                        budget: '$5,000 - $10,000',
                        country: 'United States',
                        message: '',
                      });
                    }}
                    className="px-6 py-2 bg-[#E59500] text-[#15120E] font-bold text-xs uppercase tracking-wider rounded-full hover:bg-white transition-colors mt-2"
                  >
                    Send Another Note
                  </button>
                </motion.div>
              )}

            </div>

            {/* Info Column Right */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Address block */}
              <div className="bg-[#231F17]/40 border border-[#2C2419] p-6 rounded-2xl">
                <span className="text-[10px] font-mono text-[#E59500] tracking-wider uppercase block mb-3">✦ MAILING LOCATION</span>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E59500] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-[#F9F7F2]">Address</h4>
                    <p className="text-xs text-[#A69D92] mt-1">786 Forest Hill Boulevard, Suite 203B, San Mateo, CA 94401, United States</p>
                  </div>
                </div>
              </div>

              {/* Contact info block */}
              <div className="bg-[#231F17]/40 border border-[#2C2419] p-6 rounded-2xl">
                <span className="text-[10px] font-mono text-[#E59500] tracking-wider uppercase block mb-3">✦ DIGITAL CONTACTS</span>
                
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#E59500] shrink-0" />
                    <div>
                      <h4 className="font-bold text-xs text-[#F9F7F2]">Phone Call</h4>
                      <p className="text-xs text-[#A69D92] mt-0.5">+1 (415) 385-7822</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-t border-[#2C2419] pt-4">
                    <Mail className="w-5 h-5 text-[#E59500] shrink-0" />
                    <div>
                      <h4 className="font-bold text-xs text-[#F9F7F2]">Email Inbox</h4>
                      <p className="text-xs text-[#A69D92] mt-0.5">hello@jennyscottdesign.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Work Hours block */}
              <div className="bg-[#231F17]/40 border border-[#2C2419] p-6 rounded-2xl">
                <span className="text-[10px] font-mono text-[#E59500] tracking-wider uppercase block mb-3">✦ WORK HOURS (PST)</span>
                
                <div className="flex flex-col gap-2 text-xs">
                  <div className="flex justify-between items-center text-[#A69D92]">
                    <span>Monday - Friday</span>
                    <span className="font-mono text-xs text-[#F9F7F2] font-semibold">09:00 AM - 06:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-[#A69D92] border-t border-[#2C2419] pt-2 mt-1">
                    <span>Saturday - Sunday</span>
                    <span className="font-mono text-xs text-[#E59500]">Consultation Only</span>
                  </div>
                </div>
              </div>

              {/* Social connect */}
              <div className="bg-[#231F17]/40 border border-[#2C2419] p-6 rounded-2xl">
                <span className="text-[10px] font-mono text-[#E59500] tracking-wider uppercase block mb-3">✦ STAY CONNECTED</span>
                <div className="flex items-center gap-3">
                  <a href="#" className="w-10 h-10 rounded-full bg-[#15120E] border border-[#2C2419] flex items-center justify-center text-[#A69D92] hover:text-[#E59500] hover:border-[#E59500] transition-colors"><Instagram className="w-5 h-5" /></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#15120E] border border-[#2C2419] flex items-center justify-center text-[#A69D92] hover:text-[#E59500] hover:border-[#E59500] transition-colors"><Linkedin className="w-5 h-5" /></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#15120E] border border-[#2C2419] flex items-center justify-center text-[#A69D92] hover:text-[#E59500] hover:border-[#E59500] transition-colors"><Twitter className="w-5 h-5" /></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#15120E] border border-[#2C2419] flex items-center justify-center text-[#A69D92] hover:text-[#E59500] hover:border-[#E59500] transition-colors"><Github className="w-5 h-5" /></a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* FAQ SECTION WITH CHAT ASSISTANT */}
      <section id="faq" className="py-20 md:py-28 bg-[#15120E] border-b border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* FAQ Intro Left */}
            <div className="lg:col-span-5 flex flex-col gap-6 sticky top-24">
              <span className="text-xs font-mono tracking-widest text-[#E59500] uppercase block">✦ Q&A HELP</span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F9F7F2]">
                Question? <span className="text-[#E59500]">Look Here.</span>
              </h2>

              <div className="bg-[#231F17]/40 border border-[#2C2419] rounded-2xl p-6 flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E59500]/10 flex items-center justify-center text-[#E59500] border border-[#E59500]/20">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-sm text-[#F9F7F2]">Have different questions?</h3>
                <p className="text-xs text-[#A69D92] leading-relaxed">
                  Talk to my AI Assistant built with Google Gemini to ask questions about my designs, rates, availability, or to draft custom specifications!
                </p>
                <button
                  onClick={() => setChatOpen(true)}
                  className="px-6 py-2.5 bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] rounded-full text-xs font-bold uppercase transition-all tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#E59500]/10"
                >
                  Let&apos;s Chat Now
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Accordion List Right */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {[
                {
                  id: 0,
                  q: "Which industries do you specialize in?",
                  a: "I work broadly across consumer technology, high-density analytical dashboards, food/beverage retail ordering, sustainable luxury retail, and wellness/meditation platforms. By specializing in robust spacing systems and core user-centric architectures, I can bring visual clarity to almost any domain.",
                },
                {
                  id: 1,
                  q: "Do you design mobile and web applications?",
                  a: "Yes! I design beautiful responsive websites as well as fully functional native applications (iOS and Android) that adhere to modern UI specifications like Apple Human Interface Guidelines and Google Material Design.",
                },
                {
                  id: 2,
                  q: "Do you create wireframes and prototypes?",
                  a: "Always. I believe wireframing is critical to map spatial alignment, button actions, and flows before finalizing high-fidelity vectors. All deliverables include a clickable interactive Figma prototype for developer reference.",
                },
                {
                  id: 3,
                  q: "Do you work with startups and businesses?",
                  a: "Yes! I routinely consult for newly formed early stage startups (under standard retainer or fixed project scope) and also integrate seamlessly as an external specialist with larger established tech platforms.",
                },
                {
                  id: 4,
                  q: "How long does a product design project take?",
                  a: "A typical full website or SaaS application design takes between 3 to 6 weeks, which includes comprehensive user path audits, visual explorations, sitemaps, wireframing, styling, and final spec handoff. Rapid landing pages can be shipped in under 10 days.",
                },
                {
                  id: 5,
                  q: "What is your product design process?",
                  a: "I utilize an architectural four-step workflow: Research & Usability Diagnostics, Structural Flow Mapping/Information Hierarchy, High-Fidelity UI Drafting & Prototyping, and finally, Spec Review & Developer Handoff.",
                },
              ].map((faq) => {
                const isOpen = expandedFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                      isOpen ? 'bg-[#231F17] border-[#E59500]' : 'bg-[#231F17]/30 border-[#2C2419] hover:border-[#3C3224]'
                    }`}
                  >
                    <button
                      onClick={() => setExpandedFaq(isOpen ? null : faq.id)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer"
                    >
                      <h4 className="text-sm font-semibold text-[#F9F7F2] tracking-tight">{faq.q}</h4>
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                        isOpen ? 'bg-[#E59500] border-[#E59500] text-[#15120E] rotate-180' : 'border-[#2C2419] text-[#A69D92]'
                      }`}>
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{height: 0, opacity: 0}}
                          animate={{height: 'auto', opacity: 1}}
                          exit={{height: 0, opacity: 0}}
                          transition={{duration: 0.2}}
                        >
                          <div className="px-6 pb-5 pt-1 text-xs text-[#A69D92] leading-relaxed border-t border-[#2C2419]/50">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>
        </>
      )}

      {/* LET'S CONNECT & FOOTER */}
      <footer className="bg-[#100D09] pt-20 pb-8 text-[#A69D92] border-t border-[#2C2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Banner */}
          <div className="bg-[#E59500] rounded-3xl p-8 sm:p-12 text-[#15120E] flex flex-col md:flex-row items-center justify-between gap-8 mb-16 shadow-xl">
            <div className="text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Let&apos;s Connect There</h3>
              <p className="text-sm font-medium mt-2 text-[#15120E]/80">Subscribe to my monthly newsletter to get premium design resources, visual guides, and tech insights.</p>
            </div>
            
            <div className="w-full md:w-auto max-w-sm flex items-center bg-[#15120E] p-1.5 rounded-full border border-[#2C2419]">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-transparent border-none text-[#F9F7F2] placeholder-[#6B6053] text-xs px-4 focus:outline-none"
              />
              <button
                onClick={() => alert("Subscription registered! Welcome aboard.")}
                className="px-5 py-2 bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors shrink-0"
              >
                Subscribe
              </button>
            </div>
          </div>

          {/* Links structure */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
            
            {/* Logo/Info */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
                <div className="w-10 h-10 rounded-full bg-[#E59500] flex items-center justify-center font-bold text-[#15120E] text-xl">
                  J
                </div>
                <span className="font-sans font-bold text-xl tracking-tight text-[#F9F7F2]">
                  Jenny<span className="text-[#E59500]">.</span>
                </span>
              </div>
              <p className="text-xs text-[#6B6053] leading-relaxed max-w-xs">
                Meticulous layout structure, balanced typography pairing, and user-centered design solutions for international software brands.
              </p>
              
              <div className="flex items-center gap-3 mt-2">
                <a href="#" className="w-8 h-8 rounded-full bg-[#231F17]/50 border border-[#2C2419] flex items-center justify-center text-[#6B6053] hover:text-[#E59500] hover:border-[#E59500] transition-colors"><Instagram className="w-4 h-4" /></a>
                <a href="#" className="w-8 h-8 rounded-full bg-[#231F17]/50 border border-[#2C2419] flex items-center justify-center text-[#6B6053] hover:text-[#E59500] hover:border-[#E59500] transition-colors"><Linkedin className="w-4 h-4" /></a>
                <a href="#" className="w-8 h-8 rounded-full bg-[#231F17]/50 border border-[#2C2419] flex items-center justify-center text-[#6B6053] hover:text-[#E59500] hover:border-[#E59500] transition-colors"><Twitter className="w-4 h-4" /></a>
                <a href="#" className="w-8 h-8 rounded-full bg-[#231F17]/50 border border-[#2C2419] flex items-center justify-center text-[#6B6053] hover:text-[#E59500] hover:border-[#E59500] transition-colors"><Github className="w-4 h-4" /></a>
              </div>
            </div>

            {/* Quick links */}
            <div className="md:col-span-3">
              <h4 className="font-bold text-sm text-[#F9F7F2] uppercase tracking-wider mb-4">Quick Links</h4>
              <ul className="flex flex-col gap-2.5 text-xs">
                {['home', 'services', 'about', 'portfolio', 'pricing'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleNavClick(item)}
                      className="hover:text-[#E59500] hover:translate-x-1 transition-all capitalize text-left cursor-pointer"
                    >
                      {item === 'about' ? 'About Me' : item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact info */}
            <div className="md:col-span-4">
              <h4 className="font-bold text-sm text-[#F9F7F2] uppercase tracking-wider mb-4">Contact Info</h4>
              <ul className="flex flex-col gap-3 text-xs text-[#6B6053]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E59500] shrink-0 mt-0.5" />
                  <span className="text-xs">786 Forest Hill Boulevard, Suite 203B, San Mateo, CA 94401, USA</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#E59500]" />
                  <span className="text-xs">hello@jennyscottdesign.com</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#E59500]" />
                  <span className="text-xs">+1 (415) 385-7822</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="border-t border-[#2C2419] pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6B6053]">
            <p>© 2026 Jenny Scott Design. All rights reserved.</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <a href="#" className="hover:text-[#E59500]">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-[#E59500]">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>

      {/* FLOATING CHAT DRAWER */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{opacity: 0, y: 100}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 100}}
            className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-[#231F17] border border-[#E59500] rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[480px]"
          >
            {/* Header */}
            <div className="bg-[#E59500] text-[#15120E] p-4 flex items-center justify-between shadow">
              <div className="flex items-center gap-2.5">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
                  alt="Jenny Avatar"
                  className="w-8 h-8 rounded-full object-cover border-2 border-[#15120E]"
                />
                <div>
                  <h3 className="font-extrabold text-sm leading-tight">Jenny Scott</h3>
                  <span className="text-[10px] font-mono tracking-widest font-bold">✦ AI ASSISTANT</span>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="p-1 text-[#15120E] hover:bg-black/10 rounded-full transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col max-w-[85%] ${
                    msg.role === 'user' ? 'self-end items-end' : 'self-start items-start'
                  }`}
                >
                  <div
                    className={`rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#E59500] text-[#15120E] rounded-br-none'
                        : 'bg-[#15120E]/80 text-[#F9F7F2] border border-[#2C2419] rounded-bl-none'
                    }`}
                  >
                    {msg.content}
                  </div>
                  <span className="text-[9px] font-mono text-[#6B6053] mt-1 uppercase">
                    {msg.role === 'user' ? 'You' : 'Jenny AI'}
                  </span>
                </div>
              ))}
              {chatLoading && (
                <div className="self-start flex flex-col items-start gap-1">
                  <div className="bg-[#15120E]/80 border border-[#2C2419] rounded-2xl rounded-bl-none px-4 py-2.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#E59500] rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-[#E59500] rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-[#E59500] rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendChatMessage} className="p-3 border-t border-[#2C2419] bg-[#15120E] flex gap-2">
              <input
                type="text"
                required
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about design, pricing, availability..."
                className="flex-1 bg-[#231F17] border border-[#2C2419] rounded-xl px-3 py-2 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
              />
              <button
                type="submit"
                disabled={chatLoading}
                className="w-9 h-9 rounded-xl bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PASSWORD GATE MODAL */}
      <AnimatePresence>
        {showPasswordGate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-[#15120E] border border-[#2C2419] w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl relative"
            >
              <button
                onClick={() => setShowPasswordGate(false)}
                className="absolute top-4 right-4 text-[#6B6053] hover:text-[#F9F7F2] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-[#E59500]/10 border border-[#E59500]/20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#E59500]">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#F9F7F2]">Admin Authentication</h3>
                <p className="text-xs text-[#A69D92] mt-1">Please enter your design console key to access the portfolio CMS.</p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (adminPassword === 'jenny-design-key') {
                    setIsAdminLoggedIn(true);
                    sessionStorage.setItem('jenny_admin_logged', 'true');
                    setShowPasswordGate(false);
                    setPasswordError('');
                    handleNavClick('admin');
                  } else {
                    setPasswordError('Invalid key');
                  }
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1.5">Console Access Key</label>
                  <div className="relative">
                    <input
                      type={showPasswordText ? "text" : "password"}
                      required
                      value={adminPassword}
                      onChange={(e) => {
                        setAdminPassword(e.target.value);
                        setPasswordError('');
                      }}
                      placeholder="Enter administrator passcode..."
                      className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswordText(!showPasswordText)}
                      className="absolute right-3 top-2.5 text-[#6B6053] hover:text-[#F9F7F2]"
                    >
                      {showPasswordText ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <span className="text-[9px] font-mono text-[#6B6053] block mt-1.5">
                    Demo hint: Use <span className="text-[#E59500] font-bold">jenny-design-key</span>
                  </span>
                </div>

                {passwordError && (
                  <p className="text-[11px] text-red-400 font-semibold text-center bg-red-500/10 py-2 rounded-lg border border-red-500/25">
                    Invalid administrator key. Please try again.
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Verify Key &amp; Access Hub
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PROJECT SLIDE-OVER / MODAL EDITOR */}
      <AnimatePresence>
        {editingProject !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="w-full max-w-lg bg-[#15120E] border-l border-[#2C2419] h-full p-6 sm:p-8 overflow-y-auto flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-[#2C2419] pb-4">
                  <div>
                    <span className="text-[9px] font-mono text-[#E59500] uppercase tracking-wider font-bold">CMS Editor Mode</span>
                    <h3 className="font-bold text-lg text-[#F9F7F2]">
                      {editingProject.id ? 'Edit Portfolio Project' : 'Add New Portfolio Project'}
                    </h3>
                  </div>
                  <button
                    onClick={() => setEditingProject(null)}
                    className="p-1.5 bg-[#231F17] text-[#6B6053] hover:text-[#F9F7F2] rounded-lg cursor-pointer border border-[#2C2419]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Project Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Finance Dashboard"
                      value={editingProject.title || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Subtitle / Tagline</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Next-Gen wealth tracking platform"
                      value={editingProject.subtitle || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, subtitle: e.target.value })}
                      className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Category</label>
                      <select
                        value={editingProject.category || 'web'}
                        onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as any })}
                        className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none appearance-none"
                      >
                        <option value="web">Web Design</option>
                        <option value="ui-ux">UI/UX Design</option>
                        <option value="app">Mobile App</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Hero Image URL</label>
                      <input
                        type="text"
                        required
                        placeholder="Image URL..."
                        value={editingProject.image || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                        className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Description</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell the design process, typography pairings, layout choices, and technical execution strategies..."
                      value={editingProject.description || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                      className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none resize-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Tags (Comma-separated)</label>
                    <input
                      type="text"
                      placeholder="Figma, React, Tailwind, UX Research..."
                      value={editingProject.tags ? editingProject.tags.join(', ') : ''}
                      onChange={(e) => {
                        const tgArr = e.target.value.split(',').map(t => t.trim());
                        setEditingProject({ ...editingProject, tags: tgArr });
                      }}
                      className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-2">Key Project Statistics</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[0, 1, 2].map((idx) => {
                        const currentStats = editingProject.stats || [{ value: '', label: '' }, { value: '', label: '' }, { value: '', label: '' }];
                        const itemVal = currentStats[idx]?.value || '';
                        const itemLbl = currentStats[idx]?.label || '';
                        
                        return (
                          <div key={idx} className="space-y-1 bg-[#231F17] p-2.5 rounded-xl border border-[#2C2419]">
                            <input
                              type="text"
                              placeholder="e.g. +45%"
                              value={itemVal}
                              onChange={(e) => {
                                const statsCopy = [...(editingProject.stats || [{ value: '', label: '' }, { value: '', label: '' }, { value: '', label: '' }])];
                                statsCopy[idx] = { value: e.target.value, label: statsCopy[idx]?.label || '' };
                                setEditingProject({ ...editingProject, stats: statsCopy });
                              }}
                              className="w-full bg-transparent border-none text-center font-bold text-xs text-[#E59500] focus:outline-none placeholder-[#6B6053]"
                            />
                            <input
                              type="text"
                              placeholder="e.g. Sales"
                              value={itemLbl}
                              onChange={(e) => {
                                const statsCopy = [...(editingProject.stats || [{ value: '', label: '' }, { value: '', label: '' }, { value: '', label: '' }])];
                                statsCopy[idx] = { value: statsCopy[idx]?.value || '', label: e.target.value };
                                setEditingProject({ ...editingProject, stats: statsCopy });
                              }}
                              className="w-full bg-transparent border-none text-center text-[9px] uppercase tracking-wider text-[#A69D92] focus:outline-none placeholder-[#6B6053]"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </form>
              </div>

              <div className="flex gap-3 border-t border-[#2C2419] pt-6 mt-8">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="flex-1 py-2.5 rounded-xl bg-[#231F17] hover:bg-[#2F2920] text-[#A69D92] text-xs font-bold uppercase transition-all border border-[#2C2419] cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!editingProject.title || !editingProject.description) {
                      alert("Title and Description are required!");
                      return;
                    }
                    if (editingProject.id) {
                      // Save edit
                      const updated = projects.map(p => p.id === editingProject.id ? { ...p, ...editingProject } as Project : p);
                      saveProjects(updated);
                    } else {
                      // Create new
                      const newProj: Project = {
                        id: Date.now(),
                        title: editingProject.title || 'Untitled Project',
                        subtitle: editingProject.subtitle || 'Custom Design Experience',
                        category: (editingProject.category || 'web') as any,
                        image: editingProject.image || 'https://picsum.photos/seed/' + Date.now() + '/800/600',
                        description: editingProject.description || '',
                        tags: editingProject.tags || ['Design', 'UI/UX'],
                        stats: editingProject.stats || [{ value: '+45%', label: 'Conversion' }, { value: '2.4x', label: 'Speed' }, { value: '100%', label: 'Retention' }],
                      };
                      saveProjects([...projects, newProj]);
                    }
                    setEditingProject(null);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] text-xs font-bold uppercase transition-all cursor-pointer text-center"
                >
                  Save Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BLOG POST EDITOR */}
      <AnimatePresence>
        {editingBlog !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="w-full max-w-lg bg-[#15120E] border-l border-[#2C2419] h-full p-6 sm:p-8 overflow-y-auto flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-[#2C2419] pb-4">
                  <div>
                    <span className="text-[9px] font-mono text-[#E59500] uppercase tracking-wider font-bold">CMS Editor Mode</span>
                    <h3 className="font-bold text-lg text-[#F9F7F2]">
                      {editingBlog.id ? 'Edit Blog Article' : 'Publish New Article'}
                    </h3>
                  </div>
                  <button
                    onClick={() => setEditingBlog(null)}
                    className="p-1.5 bg-[#231F17] text-[#6B6053] hover:text-[#F9F7F2] rounded-lg cursor-pointer border border-[#2C2419]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Article Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Design Systems at Scale"
                      value={editingBlog.title || ''}
                      onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                      className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Category</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Typography"
                        value={editingBlog.category || ''}
                        onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                        className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Cover Image URL</label>
                      <input
                        type="text"
                        required
                        placeholder="Image URL..."
                        value={editingBlog.image || ''}
                        onChange={(e) => setEditingBlog({ ...editingBlog, image: e.target.value })}
                        className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Publish Date</label>
                      <input
                        type="text"
                        placeholder="e.g. July 24, 2026"
                        value={editingBlog.date || new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                        onChange={(e) => setEditingBlog({ ...editingBlog, date: e.target.value })}
                        className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Author Name</label>
                      <input
                        type="text"
                        value={editingBlog.author || 'Jenny Scott'}
                        onChange={(e) => setEditingBlog({ ...editingBlog, author: e.target.value })}
                        className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                      />
                    </div>
                  </div>

                  {/* No excerpt field needed for simple card based blogs */}
                </form>
              </div>

              <div className="flex gap-3 border-t border-[#2C2419] pt-6 mt-8">
                <button
                  type="button"
                  onClick={() => setEditingBlog(null)}
                  className="flex-1 py-2.5 rounded-xl bg-[#231F17] hover:bg-[#2F2920] text-[#A69D92] text-xs font-bold uppercase transition-all border border-[#2C2419] cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!editingBlog.title) {
                      alert("Title is required!");
                      return;
                    }
                    if (editingBlog.id) {
                      // Save edit
                      const updated = blogs.map(b => b.id === editingBlog.id ? { ...b, ...editingBlog } as BlogPost : b);
                      saveBlogs(updated);
                    } else {
                      // Create new
                      const newBlog: BlogPost = {
                        id: Date.now(),
                        title: editingBlog.title || 'Untitled Article',
                        category: editingBlog.category || 'Product Design',
                        image: editingBlog.image || 'https://picsum.photos/seed/' + Date.now() + '/800/600',
                        date: editingBlog.date || new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
                        author: editingBlog.author || 'Jenny Scott',
                      };
                      saveBlogs([...blogs, newBlog]);
                    }
                    setEditingBlog(null);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] text-xs font-bold uppercase transition-all cursor-pointer text-center"
                >
                  Publish Article
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TESTIMONIAL EDITOR */}
      <AnimatePresence>
        {editingTestimonial !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="w-full max-w-lg bg-[#15120E] border-l border-[#2C2419] h-full p-6 sm:p-8 overflow-y-auto flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-[#2C2419] pb-4">
                  <div>
                    <span className="text-[9px] font-mono text-[#E59500] uppercase tracking-wider font-bold">CMS Editor Mode</span>
                    <h3 className="font-bold text-lg text-[#F9F7F2]">
                      {editingTestimonial.id ? 'Edit Testimonial Review' : 'Create New Client Review'}
                    </h3>
                  </div>
                  <button
                    onClick={() => setEditingTestimonial(null)}
                    className="p-1.5 bg-[#231F17] text-[#6B6053] hover:text-[#F9F7F2] rounded-lg cursor-pointer border border-[#2C2419]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Client Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={editingTestimonial.author || ''}
                      onChange={(e) => setEditingTestimonial({ ...editingTestimonial, author: e.target.value })}
                      className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Company Role / Designation</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. VP of Product at FinTech Inc"
                        value={editingTestimonial.role || ''}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, role: e.target.value })}
                        className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Avatar Image URL</label>
                      <input
                        type="text"
                        required
                        placeholder="Avatar Image URL..."
                        value={editingTestimonial.image || ''}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, image: e.target.value })}
                        className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Rating Stars</label>
                    <select
                      value={editingTestimonial.rating || 5}
                      onChange={(e) => setEditingTestimonial({ ...editingTestimonial, rating: parseInt(e.target.value) })}
                      className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none appearance-none"
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                      <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                      <option value={3}>⭐⭐⭐ (3 Stars)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#6B6053] uppercase block mb-1">Client Quote</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Input client's dynamic review feedback here..."
                      value={editingTestimonial.quote || ''}
                      onChange={(e) => setEditingTestimonial({ ...editingTestimonial, quote: e.target.value })}
                      className="w-full bg-[#231F17] border border-[#2C2419] rounded-xl px-4 py-2.5 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none resize-none"
                    />
                  </div>
                </form>
              </div>

              <div className="flex gap-3 border-t border-[#2C2419] pt-6 mt-8">
                <button
                  type="button"
                  onClick={() => setEditingTestimonial(null)}
                  className="flex-1 py-2.5 rounded-xl bg-[#231F17] hover:bg-[#2F2920] text-[#A69D92] text-xs font-bold uppercase transition-all border border-[#2C2419] cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!editingTestimonial.author || !editingTestimonial.quote) {
                      alert("Author and Quote are required!");
                      return;
                    }
                    if (editingTestimonial.id) {
                      // Save edit
                      const updated = testimonials.map(t => t.id === editingTestimonial.id ? { ...t, ...editingTestimonial } as Testimonial : t);
                      saveTestimonials(updated);
                    } else {
                      // Create new
                      const newTest: Testimonial = {
                        id: Date.now(),
                        author: editingTestimonial.author || 'Anonymous Client',
                        role: editingTestimonial.role || 'Design Partner',
                        image: editingTestimonial.image || 'https://picsum.photos/seed/' + Date.now() + '/200/200',
                        quote: editingTestimonial.quote || '',
                        rating: editingTestimonial.rating || 5,
                      };
                      saveTestimonials([...testimonials, newTest]);
                    }
                    setEditingTestimonial(null);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] text-xs font-bold uppercase transition-all cursor-pointer text-center"
                >
                  Save Testimonial
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI INQUIRY RESPONSE MODAL */}
      <AnimatePresence>
        {replyingToInquiry !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-[#15120E] border border-[#2C2419] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative"
            >
              {/* Header */}
              <div className="bg-[#1C1712] border-b border-[#2C2419] px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#E59500] animate-pulse" />
                  <span className="font-bold text-xs text-[#F9F7F2]">AI Reply Assistant &mdash; Powered by Gemini</span>
                </div>
                <button
                  onClick={() => setReplyingToInquiry(null)}
                  className="text-[#6B6053] hover:text-[#F9F7F2] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Inquiry context snippet */}
              <div className="p-6 border-b border-[#2C2419]/50 bg-[#231F17]/10 flex flex-col gap-2">
                <div className="flex justify-between text-xs text-[#A69D92]">
                  <span>Sender: <strong className="text-[#F9F7F2]">{replyingToInquiry.name}</strong> ({replyingToInquiry.email})</span>
                  <span>Scope: <strong className="text-[#E59500]">{replyingToInquiry.service}</strong></span>
                </div>
                <div className="bg-[#15120E] p-3 rounded-xl border border-[#2C2419]/30 text-xs italic text-[#6B6053] line-clamp-2">
                  &ldquo;{replyingToInquiry.message}&rdquo;
                </div>
              </div>

              {/* Draft Box */}
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono text-[#E59500] uppercase font-bold tracking-wider">Generated Email Draft</label>
                  {isGeneratingReply && (
                    <span className="text-[10px] font-mono text-[#A69D92] animate-pulse">Running Gemini models to craft draft...</span>
                  )}
                </div>

                {isGeneratingReply ? (
                  <div className="h-44 w-full bg-[#1C1712] rounded-2xl border border-[#2C2419] flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <div className="w-8 h-8 rounded-full border-2 border-[#E59500] border-t-transparent animate-spin mx-auto" />
                      <p className="text-[11px] font-mono text-[#6B6053] uppercase">Thinking as Jenny...</p>
                    </div>
                  </div>
                ) : (
                  <textarea
                    rows={8}
                    value={simulatedReplyContent}
                    onChange={(e) => setSimulatedReplyContent(e.target.value)}
                    className="w-full bg-[#1C1712] border border-[#2C2419] rounded-2xl p-4 text-xs text-[#F9F7F2] focus:border-[#E59500] outline-none font-mono leading-relaxed"
                  />
                )}
              </div>

              {/* Actions Footer */}
              <div className="bg-[#1C1712] border-t border-[#2C2419] px-6 py-4 flex justify-between items-center gap-4 flex-wrap">
                <p className="text-[10px] text-[#6B6053]">Feel free to edit the text before copying to your clipboard.</p>
                
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => setReplyingToInquiry(null)}
                    className="px-4 py-2 bg-[#231F17] hover:bg-[#2F2920] text-[#A69D92] text-xs font-semibold rounded-xl border border-[#2C2419] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    disabled={isGeneratingReply || !simulatedReplyContent}
                    onClick={() => {
                      navigator.clipboard.writeText(simulatedReplyContent);
                      alert("Successfully copied draft reply to clipboard!");
                    }}
                    className="px-5 py-2 bg-[#E59500] hover:bg-[#F1A417] disabled:opacity-50 text-[#15120E] text-xs font-bold uppercase rounded-xl cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Copy Reply Draft
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING TRIGGER BUTTON */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#E59500] hover:bg-[#F1A417] text-[#15120E] rounded-full flex items-center justify-center shadow-2xl shadow-[#E59500]/20 cursor-pointer border border-[#15120E] group hover:scale-105 transition-all"
        >
          <MessageSquare className="w-6 h-6 group-hover:rotate-6 transition-transform" />
          <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full" />
        </button>
      )}

    </div>
  );
}
