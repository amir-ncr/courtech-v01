"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Share2,
  TrendingUp,
  Users,
  Zap,
  Sparkles,
  Image as ImageIcon,
  Smile,
  Calendar,
  MapPin,
  X,
} from "lucide-react";
import MainNavbar from "@/components/ui/MainNavbar";
import Post from "@/components/ui/Post";

// Mock data for posts
const initialPosts = [
  {
    id: 1,
    user: {
      name: "Ahmed Benali",
      role: "Full Stack Developer",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    content:
      "Just launched my new React Native app! 🚀 Check it out and let me know what you think.",
    image: "https://picsum.photos/600/400?random=1",
    likes: 124,
    comments: 23,
    shares: 5,
    timeAgo: "2 hours ago",
    tags: ["react", "mobile", "launch"],
  },
  {
    id: 2,
    user: {
      name: "Sarah Chen",
      role: "UI/UX Designer",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    content:
      "Design systems are the foundation of scalable products. Here's my latest Figma workflow! 🎨",
    image: "https://picsum.photos/600/400?random=2",
    likes: 89,
    comments: 12,
    shares: 8,
    timeAgo: "5 hours ago",
    tags: ["design", "figma", "uiux"],
  },
  {
    id: 3,
    user: {
      name: "Yassine Mansouri",
      role: "Backend Engineer",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    },
    content:
      "Learning Rust has been a game changer for my backend development. Anyone else here using Rust?",
    image: null,
    likes: 56,
    comments: 34,
    shares: 3,
    timeAgo: "1 day ago",
    tags: ["rust", "backend", "programming"],
  },
];

// Trending topics
const trendingTopics = [
  { tag: "#React19", posts: 1240, trending: true },
  { tag: "#AIinTech", posts: 892, trending: true },
  { tag: "#WebDev", posts: 756, trending: false },
  { tag: "#SkillExchange", posts: 543, trending: true },
  { tag: "#TechCommunity", posts: 421, trending: false },
];

// Suggested connections
const suggestedConnections = [
  { name: "Omar Fares", role: "DevOps Engineer", mutual: 3 },
  { name: "Nadia Tazi", role: "Product Manager", mutual: 5 },
  { name: "Karim Idrissi", role: "Data Scientist", mutual: 2 },
];

export default function FeedPage() {
  const [posts, setPosts] = useState(initialPosts);
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("for-you");
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");

  const handleLike = (postId: number) => {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter((id) => id !== postId));
      setPosts(
        posts.map((post) =>
          post.id === postId ? { ...post, likes: post.likes - 1 } : post,
        ),
      );
    } else {
      setLikedPosts([...likedPosts, postId]);
      setPosts(
        posts.map((post) =>
          post.id === postId ? { ...post, likes: post.likes + 1 } : post,
        ),
      );
    }
  };

  const handleComment = (postId: number) => {
    // Handle comment logic here
    console.log(`Comment on post ${postId}`);
  };

  const handleShare = (postId: number) => {
    // Handle share logic here
    console.log(`Share post ${postId}`);
  };

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;

    const newPost = {
      id: posts.length + 1,
      user: {
        name: "Mohamed Amir",
        role: "Frontend Developer",
        avatar: "/avatar.png",
      },
      content: newPostContent,
      image: null,
      likes: 0,
      comments: 0,
      shares: 0,
      timeAgo: "Just now",
      tags: ["courtech", "community"],
    };

    setPosts([newPost, ...posts]);
    setNewPostContent("");
    setShowCreatePost(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/20">
      <MainNavbar />

      {/* Main Content Area */}
      <div className="md:ml-72">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header - Changed from "Feed" to "Community Hub" */}
          <div className="mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-between items-center"
            >
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
                  Community Hub
                </h1>
                <p className="text-gray-500 mt-1">
                  Discover, connect, and grow with your community
                </p>
              </div>

              {/* Create Post Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCreatePost(true)}
                className="px-4 py-2 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Create Post
              </motion.button>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Feed - Left/Center Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Feed Tabs */}
              <div className="flex gap-2 border-b border-gray-200">
                <button
                  onClick={() => setActiveTab("for-you")}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 relative ${
                    activeTab === "for-you"
                      ? "text-[#682793]"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  For You
                  {activeTab === "for-you" && (
                    <motion.div
                      layoutId="active-tab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#682793] to-[#9b4dca]"
                    />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("following")}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 relative ${
                    activeTab === "following"
                      ? "text-[#682793]"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Following
                  {activeTab === "following" && (
                    <motion.div
                      layoutId="active-tab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#682793] to-[#9b4dca]"
                    />
                  )}
                </button>
              </div>

              {/* Posts using the Post component */}
              <AnimatePresence>
                {posts.map((post, index) => (
                  <Post
                    key={post.id}
                    post={post}
                    onLike={handleLike}
                    onComment={handleComment}
                    onShare={handleShare}
                    isLiked={likedPosts.includes(post.id)}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </div>

            {/* Right Sidebar - Trending & Suggestions (No Community Stats) */}
            <div className="space-y-6">
              {/* Trending Section */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-[#682793]" />
                  <h3 className="font-semibold text-gray-900">
                    Trending Topics
                  </h3>
                </div>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <div
                      key={topic.tag}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium text-gray-800 text-sm">
                          {topic.tag}
                        </p>
                        <p className="text-xs text-gray-400">
                          {topic.posts} posts
                        </p>
                      </div>
                      {topic.trending && (
                        <span className="text-xs px-2 py-0.5 bg-red-50 text-red-500 rounded-full">
                          Trending
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Suggested Connections */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-[#682793]" />
                  <h3 className="font-semibold text-gray-900">
                    Suggested Connections
                  </h3>
                </div>
                <div className="space-y-4">
                  {suggestedConnections.map((person, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium text-gray-800 text-sm">
                          {person.name}
                        </p>
                        <p className="text-xs text-gray-400">{person.role}</p>
                        <p className="text-xs text-gray-400">
                          {person.mutual} mutual connections
                        </p>
                      </div>
                      <button className="px-3 py-1 text-xs bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg hover:shadow-md transition-all duration-300">
                        Connect
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Post Modal */}
      <AnimatePresence>
        {showCreatePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreatePost(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Create Post</h2>
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] resize-none"
                rows={4}
              />

              <div className="flex gap-2 mt-3">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <ImageIcon className="w-5 h-5 text-gray-500" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Smile className="w-5 h-5 text-gray-500" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Calendar className="w-5 h-5 text-gray-500" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <MapPin className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePost}
                  className="px-4 py-2 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Post
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
