"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  MapPin,
  Briefcase,
  Calendar,
  Edit2,
  Settings,
  Users,
  Heart,
  MessageCircle,
  Share2,
  Sparkles,
  Computer,
  Camera,
  Check,
  X,
  Save,
  Award,
  Code,
  BookOpen,
  Trophy,
  Clock,
} from "lucide-react";
import MainNavbar from "@/components/ui/MainNavbar";
import Post from "@/components/ui/Post";

// Mock user data
const userProfile = {
  id: 1,
  name: "Mohamed Amir Necer",
  username: "@mohamed_amir_necer",
  role: "Frontend Developer",
  email: "mohamed@courtech.com",
  location: "El tarf Algeria",
  bio: "Passionate frontend developer with 5+ years of experience. React enthusiast, UI/UX lover, and tech content creator. Building amazing things with code! 🚀",
  avatar:
    "https://instagram.faae2-1.fna.fbcdn.net/v/t51.82787-19/673131668_18084967133625837_1485481646092705360_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.faae2-1.fna.fbcdn.net&_nc_cat=109&_nc_oc=Q6cZ2gGA4dwuLFTvQRY-gbI64JOl8zvApHftE4btWZkvNzWbOamHbKwWAQHbt9hvOLU1ckY&_nc_ohc=IQU0I4ZukEgQ7kNvwHuldB5&_nc_gid=1X21pkGVD47e_AZAHrb9cw&edm=ALGbJPMBAAAA&ccb=7-5&oh=00_Af2q3FBENayQsydfxsBtVi6K6wVgLoA3emLhZjeKDubbHw&oe=69F5EB2A&_nc_sid=7d3ac5",
  coverPhoto: "https://picsum.photos/1200/300?random=100",
  joinDate: "January 2024",
  website: "https://mohamedamir.dev",
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "GraphQL",
  ],
  stats: {
    posts: 24,
    followers: 156,
    following: 89,
    reputation: 1240,
  },
  socialLinks: {
    github: "https://github.com/mohamedamir",
    twitter: "https://twitter.com/mohamedamir",
    linkedin: "https://linkedin.com/in/mohamedamir",
  },
};

// Mock user posts
const userPosts = [
  {
    id: 1,
    user: {
      name: "Mohamed Amir",
      role: "Frontend Developer",
      avatar: "/avatar.png",
    },
    content:
      "Just launched my new portfolio website built with Next.js 14 and Tailwind! Check it out and let me know what you think. 🚀",
    image: "https://picsum.photos/600/400?random=1",
    likes: 124,
    comments: 23,
    shares: 5,
    timeAgo: "2 days ago",
    tags: ["nextjs", "portfolio", "webdev"],
  },
  {
    id: 2,
    user: {
      name: "Mohamed Amir",
      role: "Frontend Developer",
      avatar: "/avatar.png",
    },
    content:
      "Started learning Three.js for 3D animations. Any recommendations for resources? 🤔",
    image: null,
    likes: 56,
    comments: 34,
    shares: 3,
    timeAgo: "5 days ago",
    tags: ["threejs", "3d", "learning"],
  },
  {
    id: 3,
    user: {
      name: "Mohamed Amir",
      role: "Frontend Developer",
      avatar: "/avatar.png",
    },
    content:
      "Excited to share that I've completed my React Native course! Building mobile apps now. 📱",
    image: "https://picsum.photos/600/400?random=3",
    likes: 89,
    comments: 12,
    shares: 8,
    timeAgo: "1 week ago",
    tags: ["reactnative", "mobile", "achievement"],
  },
];

// Mock achievements
const achievements = [
  {
    icon: Award,
    title: "Top Contributor",
    description: "Posted 20+ quality posts",
    earned: true,
  },
  {
    icon: Code,
    title: "Code Master",
    description: "Shared 10+ coding tips",
    earned: true,
  },
  {
    icon: Users,
    title: "Community Builder",
    description: "Gained 100+ followers",
    earned: false,
  },
  {
    icon: Trophy,
    title: "Skill Exchange Pro",
    description: "Completed 5 skill exchanges",
    earned: true,
  },
];

export default function AccountPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("posts");
  const [editedBio, setEditedBio] = useState(userProfile.bio);
  const [editedSkills, setEditedSkills] = useState(
    userProfile.skills.join(", "),
  );
  const [showCoverUpload, setShowCoverUpload] = useState(false);
  const [showAvatarUpload, setShowAvatarUpload] = useState(false);

  const handleLike = (postId: number) => {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter((id) => id !== postId));
    } else {
      setLikedPosts([...likedPosts, postId]);
    }
  };

  const handleComment = (postId: number) => {
    console.log(`Comment on post ${postId}`);
  };

  const handleShare = (postId: number) => {
    console.log(`Share post ${postId}`);
  };

  const handleSaveProfile = () => {
    // Save profile changes logic here
    setIsEditing(false);
    console.log("Profile saved:", { bio: editedBio, skills: editedSkills });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/20">
      <MainNavbar />

      {/* Main Content Area */}
      <div className="md:ml-72">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
          >
            {/* Cover Photo */}
            <div className="relative h-48 md:h-64 bg-gradient-to-r from-[#682793]/20 to-[#9b4dca]/20">
              <Image
                src={userProfile.coverPhoto}
                alt="Cover"
                fill
                className="object-cover"
              />
              <button
                onClick={() => setShowCoverUpload(true)}
                className="absolute bottom-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-lg text-white transition-all duration-300"
              >
                <Camera className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Info */}
            <div className="relative px-6 pb-6">
              {/* Avatar */}
              <div className="relative -mt-16 mb-4 inline-block">
                <div className="relative">
                  <Image
                    src={userProfile.avatar}
                    alt={userProfile.name}
                    width={120}
                    height={120}
                    className="rounded-2xl border-4 border-white shadow-lg object-cover"
                  />
                  <button
                    onClick={() => setShowAvatarUpload(true)}
                    className="absolute bottom-2 right-2 p-1.5 bg-[#682793] hover:bg-[#5a237e] rounded-full text-white transition-all duration-300"
                  >
                    <Camera className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Name and Edit Button */}
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                    {userProfile.name}
                  </h1>
                  <p className="text-gray-500 text-sm mt-1">
                    {userProfile.username}
                  </p>
                  <p className="text-[#682793] text-sm font-medium mt-1">
                    {userProfile.role}
                  </p>
                </div>

                <div className="flex gap-2">
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 border border-[#682793] text-[#682793] rounded-lg hover:bg-[#682793] hover:text-white transition-all duration-300 flex items-center gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit Profile
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-all duration-300 flex items-center gap-2"
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveProfile}
                        className="px-4 py-2 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                      >
                        <Save className="w-4 h-4" />
                        Save Changes
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Bio */}
              {!isEditing ? (
                <p className="text-gray-600 mt-4 max-w-2xl">
                  {userProfile.bio}
                </p>
              ) : (
                <div className="mt-4">
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">
                    Bio
                  </label>
                  <textarea
                    value={editedBio}
                    onChange={(e) => setEditedBio(e.target.value)}
                    rows={3}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                  />
                </div>
              )}

              {/* Profile Details */}
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{userProfile.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4" />
                  <span>{userProfile.role}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {userProfile.joinDate}</span>
                </div>
                {userProfile.website && (
                  <Link
                    href={userProfile.website}
                    target="_blank"
                    className="flex items-center gap-1 hover:text-[#682793] transition-colors"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Portfolio</span>
                  </Link>
                )}
              </div>

              {/* Skills */}
              <div className="mt-4">
                {!isEditing ? (
                  <div className="flex flex-wrap gap-2">
                    {userProfile.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-gradient-to-r from-[#682793]/10 to-[#9b4dca]/10 text-[#682793] text-sm rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1 block">
                      Skills (comma separated)
                    </label>
                    <input
                      type="text"
                      value={editedSkills}
                      onChange={(e) => setEditedSkills(e.target.value)}
                      placeholder="React, Next.js, TypeScript"
                      className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                    />
                  </div>
                )}
              </div>

              {/* Social Links */}
              <div className="flex gap-3 mt-4">
                {userProfile.socialLinks.github && (
                  <Link
                    href={userProfile.socialLinks.github}
                    target="_blank"
                    className="p-2 bg-gray-100 hover:bg-[#682793] rounded-lg transition-all duration-300 group"
                  >
                    <Computer className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                  </Link>
                )}
                {userProfile.socialLinks.twitter && (
                  <Link
                    href={userProfile.socialLinks.twitter}
                    target="_blank"
                    className="p-2 bg-gray-100 hover:bg-[#1DA1F2] rounded-lg transition-all duration-300 group"
                  >
                    <Computer className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                  </Link>
                )}
                {userProfile.socialLinks.linkedin && (
                  <Link
                    href={userProfile.socialLinks.linkedin}
                    target="_blank"
                    className="p-2 bg-gray-100 hover:bg-[#0077B5] rounded-lg transition-all duration-300 group"
                  >
                    <Computer className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {Object.entries(userProfile.stats).map(([key, value], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="text-2xl font-bold bg-gradient-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
                  {value}
                </div>
                <div className="text-xs text-gray-500 capitalize mt-1">
                  {key}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievements Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#682793]" />
              Achievements
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={index}
                    className={`p-3 rounded-xl text-center transition-all duration-300 ${
                      achievement.earned
                        ? "bg-gradient-to-r from-[#682793]/10 to-[#9b4dca]/10 border border-[#682793]/20"
                        : "bg-gray-50 border border-gray-100 opacity-50"
                    }`}
                  >
                    <Icon
                      className={`w-8 h-8 mx-auto mb-2 ${achievement.earned ? "text-[#682793]" : "text-gray-400"}`}
                    />
                    <p className="text-sm font-semibold text-gray-900">
                      {achievement.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {achievement.description}
                    </p>
                    {achievement.earned && (
                      <span className="inline-block mt-2 text-xs text-green-600 flex items-center justify-center gap-1">
                        <Check className="w-3 h-3" />
                        Earned
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Posts Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6"
          >
            {/* Tabs */}
            <div className="flex gap-2 border-b border-gray-200 mb-6">
              <button
                onClick={() => setActiveTab("posts")}
                className={`px-4 py-2 text-sm font-medium transition-all duration-300 relative ${
                  activeTab === "posts"
                    ? "text-[#682793]"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Posts
                {activeTab === "posts" && (
                  <motion.div
                    layoutId="profile-tab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#682793] to-[#9b4dca]"
                  />
                )}
              </button>
              <button
                onClick={() => setActiveTab("comments")}
                className={`px-4 py-2 text-sm font-medium transition-all duration-300 relative ${
                  activeTab === "comments"
                    ? "text-[#682793]"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Comments
                {activeTab === "comments" && (
                  <motion.div
                    layoutId="profile-tab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#682793] to-[#9b4dca]"
                  />
                )}
              </button>
              <button
                onClick={() => setActiveTab("saved")}
                className={`px-4 py-2 text-sm font-medium transition-all duration-300 relative ${
                  activeTab === "saved"
                    ? "text-[#682793]"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Saved
                {activeTab === "saved" && (
                  <motion.div
                    layoutId="profile-tab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#682793] to-[#9b4dca]"
                  />
                )}
              </button>
            </div>

            {/* Posts Grid */}
            {activeTab === "posts" && (
              <div className="space-y-6">
                {userPosts.map((post, index) => (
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
                {userPosts.length === 0 && (
                  <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                    <p className="text-gray-500">No posts yet</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "comments" && (
              <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Comments will appear here</p>
              </div>
            )}

            {activeTab === "saved" && (
              <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                <Bookmark className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Saved posts will appear here</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Cover Photo Upload Modal */}
      <AnimatePresence>
        {showCoverUpload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowCoverUpload(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Update Cover Photo
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                Choose a new cover photo for your profile
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCoverUpload(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
                  Upload
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Avatar Upload Modal */}
      <AnimatePresence>
        {showAvatarUpload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowAvatarUpload(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Update Profile Picture
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                Choose a new profile picture
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowAvatarUpload(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
                  Upload
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Add missing import
import { Bookmark } from "lucide-react";
