"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Computer } from "lucide-react";
import MainNavbar from "@/components/ui/MainNavbar";

// Types for marketplace items
interface MarketplaceItem {
  id: number;
  seller: {
    id: number;
    name: string;
    role: string;
    avatar: string;
    rating: number;
    completedSales: number;
    memberSince: string;
    verified: boolean;
  };
  title: string;
  category: string;
  subcategory: string;
  description: string;
  price: number;
  priceType: "fixed" | "negotiable" | "starting";
  images: string[];
  likes: number;
  views: number;
  orders: number;
  timeAgo: string;
  tags: string[];
  deliveryTime: string;
  revisions: number;
  isFeatured: boolean;
  isVerified: boolean;
}

// Mock data for marketplace items
const initialItems: MarketplaceItem[] = [
  {
    id: 1,
    seller: {
      id: 101,
      name: "Ahmed Benali",
      role: "Full Stack Developer",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      rating: 4.9,
      completedSales: 47,
      memberSince: "Jan 2023",
      verified: true,
    },
    title: "Custom React Dashboard Development",
    category: "Web Development",
    subcategory: "Frontend",
    description:
      "Build a fully responsive admin dashboard with React, Tailwind CSS, and real-time data integration. Includes authentication, charts, tables, and mobile responsiveness.",
    price: 299,
    priceType: "fixed",
    images: [
      "https://picsum.photos/400/300?random=1",
      "https://picsum.photos/400/300?random=2",
    ],
    likes: 45,
    views: 1230,
    orders: 23,
    timeAgo: "2 hours ago",
    tags: ["react", "dashboard", "tailwind", "admin"],
    deliveryTime: "5-7 days",
    revisions: 2,
    isFeatured: true,
    isVerified: true,
  },
  {
    id: 2,
    seller: {
      id: 102,
      name: "Sarah Chen",
      role: "UI/UX Designer",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
      rating: 4.8,
      completedSales: 38,
      memberSince: "Mar 2023",
      verified: true,
    },
    title: "Complete UI/UX Design Package",
    category: "Design",
    subcategory: "UI/UX",
    description:
      "Complete product design from wireframes to high-fidelity prototypes. Includes user flows, design system, and interactive mockups in Figma.",
    price: 499,
    priceType: "fixed",
    images: [
      "https://picsum.photos/400/300?random=3",
      "https://picsum.photos/400/300?random=4",
    ],
    likes: 89,
    views: 2450,
    orders: 31,
    timeAgo: "5 hours ago",
    tags: ["figma", "uiux", "prototyping", "design-system"],
    deliveryTime: "7-10 days",
    revisions: 3,
    isFeatured: true,
    isVerified: true,
  },
  {
    id: 3,
    seller: {
      id: 103,
      name: "Yassine Mansouri",
      role: "Backend Engineer",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
      rating: 4.7,
      completedSales: 19,
      memberSince: "Jun 2023",
      verified: false,
    },
    title: "RESTful API Development with Node.js",
    category: "Backend",
    subcategory: "API",
    description:
      "Build secure and scalable REST APIs using Node.js, Express, and MongoDB. Includes authentication, documentation, and deployment setup.",
    price: 399,
    priceType: "negotiable",
    images: ["https://picsum.photos/400/300?random=5"],
    likes: 34,
    views: 890,
    orders: 12,
    timeAgo: "1 day ago",
    tags: ["nodejs", "express", "mongodb", "api"],
    deliveryTime: "4-6 days",
    revisions: 2,
    isFeatured: false,
    isVerified: false,
  },
  {
    id: 4,
    seller: {
      id: 104,
      name: "Nadia Tazi",
      role: "Mobile Developer",
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
      rating: 5.0,
      completedSales: 52,
      memberSince: "Oct 2022",
      verified: true,
    },
    title: "Cross-Platform Mobile App Development",
    category: "Mobile",
    subcategory: "React Native",
    description:
      "Build high-performance mobile apps for iOS and Android using React Native. Features include push notifications, offline support, and app store deployment.",
    price: 899,
    priceType: "fixed",
    images: [
      "https://picsum.photos/400/300?random=6",
      "https://picsum.photos/400/300?random=7",
    ],
    likes: 67,
    views: 1780,
    orders: 28,
    timeAgo: "3 days ago",
    tags: ["reactnative", "mobile", "ios", "android"],
    deliveryTime: "10-14 days",
    revisions: 3,
    isFeatured: true,
    isVerified: true,
  },
  {
    id: 5,
    seller: {
      id: 105,
      name: "Omar Fares",
      role: "DevOps Engineer",
      avatar: "https://randomuser.me/api/portraits/men/5.jpg",
      rating: 4.6,
      completedSales: 14,
      memberSince: "Aug 2023",
      verified: false,
    },
    title: "Docker & Kubernetes Setup",
    category: "DevOps",
    subcategory: "Containerization",
    description:
      "Complete containerization and orchestration setup for your applications. Includes Dockerfiles, docker-compose, and Kubernetes manifests.",
    price: 299,
    priceType: "starting",
    images: ["https://picsum.photos/400/300?random=8"],
    likes: 23,
    views: 560,
    orders: 8,
    timeAgo: "4 days ago",
    tags: ["docker", "kubernetes", "devops", "containers"],
    deliveryTime: "3-5 days",
    revisions: 1,
    isFeatured: false,
    isVerified: false,
  },
  {
    id: 6,
    seller: {
      id: 106,
      name: "Leila Hakimi",
      role: "Graphic Designer",
      avatar: "https://randomuser.me/api/portraits/women/6.jpg",
      rating: 4.9,
      completedSales: 63,
      memberSince: "Dec 2022",
      verified: true,
    },
    title: "Professional Logo & Brand Identity",
    category: "Design",
    subcategory: "Branding",
    description:
      "Complete brand identity package including primary logo, variations, color palette, typography, and brand guidelines.",
    price: 249,
    priceType: "fixed",
    images: [
      "https://picsum.photos/400/300?random=9",
      "https://picsum.photos/400/300?random=10",
    ],
    likes: 112,
    views: 3210,
    orders: 56,
    timeAgo: "1 week ago",
    tags: ["logo", "branding", "identity", "graphic-design"],
    deliveryTime: "3-5 days",
    revisions: 4,
    isFeatured: true,
    isVerified: true,
  },
];

// Categories
const categories = [
  { name: "All", icon: Computer, count: 156 },
  { name: "Web Development", icon: Computer, count: 45 },
  { name: "Design", icon: Computer, count: 38 },
  { name: "Backend", icon: Computer, count: 22 },
  { name: "Mobile", icon: Computer, count: 28 },
  { name: "DevOps", icon: Computer, count: 15 },
  { name: "AI/ML", icon: Computer, count: 8 },
];

// Sort options
const sortOptions = [
  { value: "recent", label: "Most Recent" },
  { value: "popular", label: "Most Popular" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export default function MarketplacePage() {
  const [items, setItems] = useState(initialItems);
  const [likedItems, setLikedItems] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [selectedItem, setSelectedItem] = useState<MarketplaceItem | null>(
    null,
  );
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLike = (itemId: number) => {
    if (likedItems.includes(itemId)) {
      setLikedItems(likedItems.filter((id) => id !== itemId));
      setItems(
        items.map((item) =>
          item.id === itemId ? { ...item, likes: item.likes - 1 } : item,
        ),
      );
    } else {
      setLikedItems([...likedItems, itemId]);
      setItems(
        items.map((item) =>
          item.id === itemId ? { ...item, likes: item.likes + 1 } : item,
        ),
      );
    }
  };

  // Filter and sort items
  const filteredItems = items
    .filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        searchQuery === "" ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase()),
        );
      const matchesPrice =
        item.price >= priceRange[0] && item.price <= priceRange[1];
      return matchesCategory && matchesSearch && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.timeAgo).getTime() - new Date(a.timeAgo).getTime();
        case "popular":
          return b.views - a.views;
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        default:
          return 0;
      }
    });

  const categoriesCount = categories.reduce(
    (acc, cat) => {
      if (cat.name === "All") acc["All"] = items.length;
      else
        acc[cat.name] = items.filter(
          (item) => item.category === cat.name,
        ).length;
      return acc;
    },
    {} as Record<string, number>,
  );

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
                  Marketplace
                </h1>
                <p className="text-gray-500 mt-1">
                  Buy and sell digital services
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-2.5 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
              >
                <Computer className="w-4 h-4" />
                Sell a Service
              </motion.button>
            </div>
          </motion.div>

          {/* Stats Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
              <Computer className="w-6 h-6 text-[#682793] mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">156+</div>
              <div className="text-xs text-gray-500">Services</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
              <Computer className="w-6 h-6 text-[#682793] mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">89+</div>
              <div className="text-xs text-gray-500">Sellers</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
              <Computer className="w-6 h-6 text-[#682793] mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">1.2K+</div>
              <div className="text-xs text-gray-500">Orders Completed</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
              <Computer className="w-6 h-6 text-[#682793] mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">4.8/5</div>
              <div className="text-xs text-gray-500">Avg. Rating</div>
            </div>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm mb-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Computer className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                />
              </div>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300 bg-white"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              {/* View Toggle */}
              <div className="flex gap-1 p-1 bg-gray-100 rounded-lg">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    viewMode === "grid"
                      ? "bg-white text-[#682793] shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Computer className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    viewMode === "list"
                      ? "bg-white text-[#682793] shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Computer className="w-5 h-5" />
                </button>
              </div>

              {/* Filter Button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all duration-300"
              >
                <Computer className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-600">Filters</span>
              </button>
            </div>

            {/* Advanced Filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 pt-4 border-t border-gray-100"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-2 block">
                        Price Range
                      </label>
                      <div className="flex items-center gap-4">
                        <input
                          type="number"
                          placeholder="Min"
                          value={priceRange[0]}
                          onChange={(e) =>
                            setPriceRange([
                              Number(e.target.value),
                              priceRange[1],
                            ])
                          }
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793]"
                        />
                        <span>-</span>
                        <input
                          type="number"
                          placeholder="Max"
                          value={priceRange[1]}
                          onChange={(e) =>
                            setPriceRange([
                              priceRange[0],
                              Number(e.target.value),
                            ])
                          }
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-2 block">
                        Delivery Time
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793]">
                        <option value="">Any time</option>
                        <option value="3">3 days or less</option>
                        <option value="7">7 days or less</option>
                        <option value="14">14 days or less</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category.name
                      ? "bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white shadow-md"
                      : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.name}
                  <span className="text-xs opacity-75">
                    ({categoriesCount[category.name] || 0})
                  </span>
                </button>
              );
            })}
          </motion.div>

          {/* Items Grid/List */}
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
              <Computer className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No services found</p>
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-4"
              }
            >
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  onClick={() => {
                    setSelectedItem(item);
                    setShowDetailsModal(true);
                  }}
                  className={`bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden ${
                    viewMode === "list" ? "flex" : ""
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`relative ${viewMode === "list" ? "w-48 flex-shrink-0" : "aspect-video"}`}
                  >
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                    {item.isFeatured && (
                      <div className="absolute top-2 left-2 px-2 py-1 bg-yellow-500 text-white text-xs rounded-full flex items-center gap-1">
                        <Computer className="w-3 h-3" />
                        Featured
                      </div>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(item.id);
                      }}
                      className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300"
                    >
                      <Computer
                        className={`w-4 h-4 ${likedItems.includes(item.id) ? "fill-red-500 text-red-500" : "text-gray-500"}`}
                      />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex-1">
                    {/* Seller Info */}
                    <div className="flex items-center gap-2 mb-2">
                      <Image
                        src={item.seller.avatar}
                        alt={item.seller.name}
                        width={24}
                        height={24}
                        className="rounded-full"
                      />
                      <span className="text-xs text-gray-600">
                        {item.seller.name}
                      </span>
                      {item.seller.verified && (
                        <Computer className="w-3 h-3 text-blue-500" />
                      )}
                      <div className="flex items-center gap-0.5 ml-auto">
                        <Computer className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="text-xs font-medium">
                          {item.seller.rating}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                      {item.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Price and Actions */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-[#682793]">
                          ${item.price}
                        </span>
                        {item.priceType === "starting" && (
                          <span className="text-xs text-gray-500">+</span>
                        )}
                        <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                          <Computer className="w-3 h-3" />
                          {item.deliveryTime}
                        </p>
                      </div>
                      <button className="px-3 py-1.5 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white text-sm rounded-lg hover:shadow-md transition-all duration-300">
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Item Details Modal */}
      <AnimatePresence>
        {showDetailsModal && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowDetailsModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              {/* Modal Header */}
              <div className="relative h-64">
                <Image
                  src={selectedItem.images[0]}
                  alt={selectedItem.title}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-all duration-300"
                >
                  <Computer className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-purple-100 text-[#682793] text-xs rounded-full">
                        {selectedItem.category}
                      </span>
                      {selectedItem.isVerified && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full flex items-center gap-1">
                          <Computer className="w-3 h-3" />
                          Verified
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      {selectedItem.title}
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>
                </div>

                {/* Seller Info */}
                <div className="bg-gray-50 rounded-xl p-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Image
                      src={selectedItem.seller.avatar}
                      alt={selectedItem.seller.name}
                      width={56}
                      height={56}
                      className="rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900">
                          {selectedItem.seller.name}
                        </h3>
                        {selectedItem.seller.verified && (
                          <Computer className="w-4 h-4 text-blue-500" />
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        {selectedItem.seller.role}
                      </p>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Computer className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          {selectedItem.seller.rating}
                        </span>
                        <span>{selectedItem.seller.completedSales} sales</span>
                        <span>Since {selectedItem.seller.memberSince}</span>
                      </div>
                    </div>
                    <button className="px-4 py-2 border border-[#682793] text-[#682793] rounded-lg hover:bg-[#682793] hover:text-white transition-all duration-300">
                      Contact Seller
                    </button>
                  </div>
                </div>

                {/* Service Details */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Computer className="w-5 h-5 text-[#682793]" />
                    <div>
                      <p className="text-xs text-gray-500">Delivery Time</p>
                      <p className="font-semibold text-gray-900">
                        {selectedItem.deliveryTime}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Computer className="w-5 h-5 text-[#682793]" />
                    <div>
                      <p className="text-xs text-gray-500">Revisions</p>
                      <p className="font-semibold text-gray-900">
                        {selectedItem.revisions} included
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pricing */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-500">Total Price</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-[#682793]">
                          ${selectedItem.price}
                        </span>
                        {selectedItem.priceType === "starting" && (
                          <span className="text-sm text-gray-500">+</span>
                        )}
                      </div>
                      {selectedItem.priceType === "negotiable" && (
                        <p className="text-xs text-gray-500">
                          Price negotiable
                        </p>
                      )}
                    </div>
                    <button className="px-6 py-3 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                      <Computer className="w-4 h-4" />
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
