"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Bookmark,
  Send,
} from "lucide-react";

interface PostProps {
  post: {
    id: number;
    user: {
      name: string;
      role: string;
      avatar: string;
    };
    content: string;
    image: string | null;
    likes: number;
    comments: number;
    shares: number;
    timeAgo: string;
    tags?: string[];
  };
  onLike: (postId: number) => void;
  onComment: (postId: number) => void;
  onShare: (postId: number) => void;
  isLiked: boolean;
  index?: number;
}

export default function Post({
  post,
  onLike,
  onComment,
  onShare,
  isLiked,
  index = 0,
}: PostProps) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      // Handle comment submission here
      setCommentText("");
      onComment(post.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="p-5 pb-3">
        {/* Post Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Image
                src={post.user.avatar}
                alt={post.user.name}
                width={48}
                height={48}
                className="rounded-full object-cover border-2 border-white shadow-sm"
              />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 hover:text-[#682793] transition-colors cursor-pointer">
                {post.user.name}
              </h3>
              <p className="text-xs text-gray-500">{post.user.role}</p>
              <p className="text-xs text-gray-400 mt-0.5">{post.timeAgo}</p>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <MoreHorizontal className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Post Content */}
        <div className="mt-3">
          <p className="text-gray-700 leading-relaxed">{post.content}</p>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 bg-gradient-to-r from-[#682793]/10 to-[#9b4dca]/10 text-[#682793] rounded-full cursor-pointer hover:from-[#682793]/20 hover:to-[#9b4dca]/20 transition-all duration-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Post Image */}
        {post.image && (
          <div className="mt-4 rounded-xl overflow-hidden">
            <Image
              src={post.image}
              alt="Post content"
              width={600}
              height={400}
              className="w-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        {/* Post Stats */}
        <div className="flex items-center justify-between mt-4 px-1 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <div className="flex -space-x-1">
              <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <Heart className="w-3 h-3 text-white fill-white" />
              </div>
              <div className="w-5 h-5 bg-[#682793] rounded-full flex items-center justify-center">
                <ThumbsUp className="w-3 h-3 text-white" />
              </div>
            </div>
            <span>{post.likes} likes</span>
          </div>
          <div className="flex gap-3">
            <span>{post.comments} comments</span>
            <span>{post.shares} shares</span>
          </div>
        </div>

        {/* Post Actions */}
        <div className="flex items-center justify-around mt-3 pt-3 border-t border-gray-100">
          <button
            onClick={() => onLike(post.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
              isLiked
                ? "text-red-500 bg-red-50"
                : "text-gray-500 hover:text-red-500 hover:bg-red-50"
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500" : ""}`} />
            <span className="text-sm font-medium">Like</span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-500 hover:text-[#682793] hover:bg-purple-50 transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">Comment</span>
          </button>

          <button
            onClick={() => onShare(post.id)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-500 hover:text-green-500 hover:bg-green-50 transition-all duration-300"
          >
            <Share2 className="w-5 h-5" />
            <span className="text-sm font-medium">Share</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-500 hover:text-[#682793] hover:bg-purple-50 transition-all duration-300">
            <Bookmark className="w-5 h-5" />
            <span className="text-sm font-medium">Save</span>
          </button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-gray-100"
          >
            {/* Sample comments - you can make this dynamic */}
            <div className="space-y-3 mb-4">
              <div className="flex gap-2">
                <Image
                  src="https://randomuser.me/api/portraits/men/5.jpg"
                  alt="Commenter"
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <div className="flex-1 bg-gray-50 rounded-lg p-2">
                  <p className="text-xs font-semibold">Ahmed R.</p>
                  <p className="text-xs text-gray-600">
                    Great post! Thanks for sharing 🙌
                  </p>
                </div>
              </div>
            </div>

            {/* Comment Input */}
            <form onSubmit={handleSubmitComment} className="flex gap-2">
              <Image
                src="https://randomuser.me/api/portraits/men/1.jpg"
                alt="Your avatar"
                width={32}
                height={32}
                className="rounded-full"
              />
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300 pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#682793] hover:text-[#9b4dca] transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

// Import ThumbsUp if not already imported
import { ThumbsUp } from "lucide-react";
