"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Repeat2,
  Search,
  Filter,
  Sparkles,
  X,
  Send,
  TrendingUp,
  Users,
  Star,
  Clock,
  CheckCircle,
  MessageCircle,
  Heart,
  Share2,
  Bookmark,
  Tag,
  Award,
  Zap,
  Handshake,
  Code,
  Palette,
  Database,
  Globe,
  Smartphone,
  Computer,
  TrendingUp as TrendingUpIcon,
  Loader,
} from "lucide-react";
import MainNavbar from "@/components/ui/MainNavbar";

// Types for skill exchange offers
interface SkillOffer {
  id: number;
  user: {
    name: string;
    role: string;
    avatar: string;
    rating: number;
    completedExchanges: number;
  };
  offerSkill: string;
  offerSkillCategory: string;
  wantSkill: string;
  wantSkillCategory: string;
  description: string;
  experienceLevel: "beginner" | "intermediate" | "advanced";
  timeCommitment: string;
  likes: number;
  comments: number;
  shares: number;
  timeAgo: string;
  tags: string[];
  isActive: boolean;
}

// Mock data for skill exchange offers
const initialOffers: SkillOffer[] = [
  {
    id: 1,
    user: {
      name: "Ahmed Benali",
      role: "Full Stack Developer",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      rating: 4.8,
      completedExchanges: 12,
    },
    offerSkill: "React / Next.js",
    offerSkillCategory: "Frontend",
    wantSkill: "UI/UX Design",
    wantSkillCategory: "Design",
    description:
      "I'm an experienced React developer looking to improve my design skills. I can help you build responsive web applications, optimize performance, and implement complex state management. In exchange, I want to learn modern UI/UX principles, Figma workflows, and design systems.",
    experienceLevel: "advanced",
    timeCommitment: "2-3 hours/week",
    likes: 34,
    comments: 8,
    shares: 3,
    timeAgo: "2 hours ago",
    tags: ["react", "nextjs", "uiux", "figma"],
    isActive: true,
  },
  {
    id: 2,
    user: {
      name: "Sarah Chen",
      role: "UI/UX Designer",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
      rating: 4.9,
      completedExchanges: 8,
    },
    offerSkill: "UI/UX Design (Figma)",
    offerSkillCategory: "Design",
    wantSkill: "Mobile Development (Flutter)",
    wantSkillCategory: "Mobile",
    description:
      "Professional UI/UX designer with 4 years of experience. I can teach you design principles, user research, prototyping, and design systems. Looking to learn Flutter development to build my own app ideas.",
    experienceLevel: "intermediate",
    timeCommitment: "3-4 hours/week",
    likes: 28,
    comments: 5,
    shares: 2,
    timeAgo: "5 hours ago",
    tags: ["figma", "uiux", "flutter", "mobile"],
    isActive: true,
  },
  {
    id: 3,
    user: {
      name: "Yassine Mansouri",
      role: "Backend Engineer",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
      rating: 4.7,
      completedExchanges: 5,
    },
    offerSkill: "Python / Django",
    offerSkillCategory: "Backend",
    wantSkill: "DevOps / Cloud",
    wantSkillCategory: "DevOps",
    description:
      "Backend developer specializing in Python and Django. Can help with API development, database design, and server architecture. Looking to learn Docker, Kubernetes, and cloud deployment (AWS/GCP).",
    experienceLevel: "intermediate",
    timeCommitment: "2-4 hours/week",
    likes: 42,
    comments: 12,
    shares: 5,
    timeAgo: "1 day ago",
    tags: ["python", "django", "devops", "docker"],
    isActive: true,
  },
  {
    id: 4,
    user: {
      name: "Nadia Tazi",
      role: "Mobile Developer",
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
      rating: 5.0,
      completedExchanges: 15,
    },
    offerSkill: "React Native",
    offerSkillCategory: "Mobile",
    wantSkill: "Backend Development (Node.js)",
    wantSkillCategory: "Backend",
    description:
      "Experienced React Native developer. Can help you build cross-platform mobile apps, implement native features, and optimize performance. Want to learn Node.js backend development to become full-stack.",
    experienceLevel: "advanced",
    timeCommitment: "3-5 hours/week",
    likes: 56,
    comments: 15,
    shares: 7,
    timeAgo: "2 days ago",
    tags: ["reactnative", "nodejs", "fullstack", "mobile"],
    isActive: true,
  },
];

// Categories for filtering
const categories = [
  { name: "All", icon: Repeat2 },
  { name: "Frontend", icon: Code },
  { name: "Backend", icon: Database },
  { name: "Mobile", icon: Smartphone },
  { name: "Design", icon: Palette },
  { name: "DevOps", icon: Globe },
];

// Experience levels
const experienceLevels = [
  {
    value: "beginner",
    label: "Beginner",
    color: "bg-green-100 text-green-700",
  },
  {
    value: "intermediate",
    label: "Intermediate",
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    value: "advanced",
    label: "Advanced",
    color: "bg-purple-100 text-purple-700",
  },
];

// Popular skills
const popularSkills = [
  { name: "React", count: 45, category: "Frontend" },
  { name: "UI/UX Design", count: 38, category: "Design" },
  { name: "Python", count: 32, category: "Backend" },
  { name: "Flutter", count: 28, category: "Mobile" },
  { name: "Figma", count: 25, category: "Design" },
  { name: "Node.js", count: 22, category: "Backend" },
];

export default function SkillExchangePage() {
  const [offers, setOffers] = useState(initialOffers);
  const [likedOffers, setLikedOffers] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // New offer form state
  const [newOffer, setNewOffer] = useState({
    offerSkill: "",
    wantSkill: "",
    description: "",
    experienceLevel: "intermediate",
    timeCommitment: "",
  });

  const handleLike = (offerId: number) => {
    if (likedOffers.includes(offerId)) {
      setLikedOffers(likedOffers.filter((id) => id !== offerId));
      setOffers(
        offers.map((offer) =>
          offer.id === offerId ? { ...offer, likes: offer.likes - 1 } : offer,
        ),
      );
    } else {
      setLikedOffers([...likedOffers, offerId]);
      setOffers(
        offers.map((offer) =>
          offer.id === offerId ? { ...offer, likes: offer.likes + 1 } : offer,
        ),
      );
    }
  };

  const handleComment = (offerId: number) => {
    console.log(`Comment on offer ${offerId}`);
  };

  const handleShare = (offerId: number) => {
    console.log(`Share offer ${offerId}`);
  };

  const handleCreateOffer = () => {
    if (!newOffer.offerSkill || !newOffer.wantSkill || !newOffer.description) {
      alert("Please fill in all required fields");
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const offer: SkillOffer = {
        id: offers.length + 1,
        user: {
          name: "Mohamed Amir",
          role: "Frontend Developer",
          avatar: "/avatar.png",
          rating: 4.9,
          completedExchanges: 7,
        },
        offerSkill: newOffer.offerSkill,
        offerSkillCategory: "Frontend",
        wantSkill: newOffer.wantSkill,
        wantSkillCategory: "General",
        description: newOffer.description,
        experienceLevel: newOffer.experienceLevel as any,
        timeCommitment: newOffer.timeCommitment,
        likes: 0,
        comments: 0,
        shares: 0,
        timeAgo: "Just now",
        tags: [
          newOffer.offerSkill.toLowerCase(),
          newOffer.wantSkill.toLowerCase(),
        ],
        isActive: true,
      };

      setOffers([offer, ...offers]);
      setNewOffer({
        offerSkill: "",
        wantSkill: "",
        description: "",
        experienceLevel: "intermediate",
        timeCommitment: "",
      });
      setShowCreateModal(false);
      setLoading(false);
    }, 1000);
  };

  // Filter offers based on category and search
  const filteredOffers = offers.filter((offer) => {
    const matchesCategory =
      selectedCategory === "All" ||
      offer.offerSkillCategory === selectedCategory ||
      offer.wantSkillCategory === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      offer.offerSkill.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.wantSkill.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getExperienceLevelBadge = (level: string) => {
    const found = experienceLevels.find((el) => el.value === level);
    return found?.color || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/20">
      <MainNavbar />

      {/* Main Content Area */}
      <div className="md:ml-72">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
                  Skill Exchange
                </h1>
                <p className="text-gray-500 mt-1">
                  Teach what you know, learn what you love
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCreateModal(true)}
                className="px-5 py-2.5 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
              >
                <Handshake className="w-4 h-4" />
                Offer a Skill
              </motion.button>
            </div>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 mt-4">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category.name
                        ? "bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white shadow-md"
                        : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {category.name}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Feed - Skill Exchange Offers */}
            <div className="lg:col-span-2 space-y-6">
              {filteredOffers.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                  <Handshake className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">
                    No skill exchange offers found
                  </p>
                </div>
              ) : (
                filteredOffers.map((offer, index) => (
                  <motion.div
                    key={offer.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -2 }}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
                  >
                    <div className="p-5">
                      {/* User Info */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Image
                            src={offer.user.avatar}
                            alt={offer.user.name}
                            width={48}
                            height={48}
                            className="rounded-full object-cover"
                          />
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {offer.user.name}
                            </h3>
                            <p className="text-xs text-gray-500">
                              {offer.user.role}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="flex items-center gap-0.5">
                                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                <span className="text-xs font-medium">
                                  {offer.user.rating}
                                </span>
                              </div>
                              <span className="text-xs text-gray-400">•</span>
                              <span className="text-xs text-gray-500">
                                {offer.user.completedExchanges} exchanges
                              </span>
                            </div>
                          </div>
                        </div>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${getExperienceLevelBadge(offer.experienceLevel)}`}
                        >
                          {offer.experienceLevel}
                        </span>
                      </div>

                      {/* Skills Exchange */}
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 mb-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1 text-center">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                              <Code className="w-6 h-6 text-[#682793]" />
                            </div>
                            <p className="text-xs text-gray-500 mb-1">
                              Offering
                            </p>
                            <p className="font-semibold text-gray-900">
                              {offer.offerSkill}
                            </p>
                          </div>
                          <div className="flex flex-col items-center">
                            <Handshake className="w-8 h-8 text-[#682793] mb-2" />
                            <span className="text-xs text-gray-500">for</span>
                          </div>
                          <div className="flex-1 text-center">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                              <Sparkles className="w-6 h-6 text-[#9b4dca]" />
                            </div>
                            <p className="text-xs text-gray-500 mb-1">Want</p>
                            <p className="font-semibold text-gray-900">
                              {offer.wantSkill}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-700 text-sm leading-relaxed mb-3">
                        {offer.description}
                      </p>

                      {/* Time Commitment */}
                      <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{offer.timeCommitment}</span>
                      </div>

                      {/* Tags */}
                      {offer.tags && offer.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {offer.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <button
                          onClick={() => handleLike(offer.id)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-300 ${
                            likedOffers.includes(offer.id)
                              ? "text-red-500 bg-red-50"
                              : "text-gray-500 hover:text-red-500 hover:bg-red-50"
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 ${likedOffers.includes(offer.id) ? "fill-red-500" : ""}`}
                          />
                          <span className="text-sm">{offer.likes}</span>
                        </button>

                        <button
                          onClick={() => handleComment(offer.id)}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-gray-500 hover:text-[#682793] hover:bg-purple-50 transition-all duration-300"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span className="text-sm">{offer.comments}</span>
                        </button>

                        <button
                          onClick={() => handleShare(offer.id)}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-gray-500 hover:text-green-500 hover:bg-green-50 transition-all duration-300"
                        >
                          <Share2 className="w-4 h-4" />
                          <span className="text-sm">{offer.shares}</span>
                        </button>

                        <button className="px-4 py-1.5 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white text-sm rounded-lg hover:shadow-md transition-all duration-300">
                          Request Exchange
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Stats Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gradient-to-r from-[#682793]/5 to-[#9b4dca]/5 rounded-2xl p-5 border border-[#682793]/10"
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUpIcon className="w-5 h-5 text-[#682793]" />
                  <h3 className="font-semibold text-gray-900">
                    Exchange Stats
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Active Offers</span>
                    <span className="font-semibold text-[#682793]">
                      {offers.length}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Completed Exchanges</span>
                    <span className="font-semibold text-[#682793]">1,234</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Happy Members</span>
                    <span className="font-semibold text-[#682793]">856</span>
                  </div>
                </div>
              </motion.div>

              {/* Popular Skills */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-[#682793]" />
                  <h3 className="font-semibold text-gray-900">
                    Popular Skills
                  </h3>
                </div>
                <div className="space-y-3">
                  {popularSkills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium text-gray-800 text-sm">
                          {skill.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          {skill.category}
                        </p>
                      </div>
                      <span className="text-xs px-2 py-1 bg-purple-50 text-[#682793] rounded-full">
                        {skill.count} offers
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Tips Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-[#682793]" />
                  <h3 className="font-semibold text-gray-900">Exchange Tips</h3>
                </div>
                <div className="space-y-3 text-sm text-gray-600">
                  <p className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                    Be clear about what you offer and want
                  </p>
                  <p className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                    Set realistic time expectations
                  </p>
                  <p className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                    Build reputation by completing exchanges
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Offer Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Offer a Skill Exchange
                </h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="space-y-5">
                {/* What you offer */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">
                    What skill are you offering? *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., React Development, UI Design, Python..."
                    value={newOffer.offerSkill}
                    onChange={(e) =>
                      setNewOffer({ ...newOffer, offerSkill: e.target.value })
                    }
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                  />
                </div>

                {/* What you want */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">
                    What skill do you want to learn? *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Flutter, UX Research, AWS..."
                    value={newOffer.wantSkill}
                    onChange={(e) =>
                      setNewOffer({ ...newOffer, wantSkill: e.target.value })
                    }
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">
                    Description *
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your experience, what you can teach, and what you're looking to learn..."
                    value={newOffer.description}
                    onChange={(e) =>
                      setNewOffer({ ...newOffer, description: e.target.value })
                    }
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Experience Level */}
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1 block">
                      Your Experience Level
                    </label>
                    <select
                      value={newOffer.experienceLevel}
                      onChange={(e) =>
                        setNewOffer({
                          ...newOffer,
                          experienceLevel: e.target.value,
                        })
                      }
                      className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>

                  {/* Time Commitment */}
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1 block">
                      Time Commitment
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 2-3 hours/week"
                      value={newOffer.timeCommitment}
                      onChange={(e) =>
                        setNewOffer({
                          ...newOffer,
                          timeCommitment: e.target.value,
                        })
                      }
                      className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateOffer}
                    disabled={loading}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Post Offer
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
