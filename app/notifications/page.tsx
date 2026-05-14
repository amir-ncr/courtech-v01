"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bell,
  Heart,
  MessageCircle,
  UserPlus,
  ShoppingBag,
  Repeat2,
  CheckCircle,
  Trash2,
  Clock,
} from "lucide-react";
import MainNavbar from "@/components/ui/MainNavbar";

// Types for notifications
interface Notification {
  id: number;
  type: "like" | "comment" | "follow" | "skill" | "marketplace";
  message: string;
  timestamp: Date;
  isRead: boolean;
  userName?: string;
  userAvatar?: string;
}

// Mock notifications data
const initialNotifications: Notification[] = [
  {
    id: 1,
    type: "like",
    message: "Ahmed Benali liked your post",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    isRead: false,
    userName: "Ahmed Benali",
    userAvatar: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    type: "comment",
    message: "Sarah Chen commented on your post",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    isRead: false,
    userName: "Sarah Chen",
    userAvatar: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: 3,
    type: "follow",
    message: "Yassine Mansouri started following you",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isRead: false,
    userName: "Yassine Mansouri",
    userAvatar: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    id: 4,
    type: "skill",
    message: "Nadia Tazi wants to exchange skills with you",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    isRead: true,
    userName: "Nadia Tazi",
    userAvatar: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    id: 5,
    type: "marketplace",
    message: "New order received for your service",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: 6,
    type: "like",
    message: "Omar Fares liked your comment",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    isRead: true,
    userName: "Omar Fares",
    userAvatar: "https://randomuser.me/api/portraits/men/5.jpg",
  },
];

const notificationIcons = {
  like: { icon: Heart, color: "text-red-500", bg: "bg-red-50" },
  comment: { icon: MessageCircle, color: "text-blue-500", bg: "bg-blue-50" },
  follow: { icon: UserPlus, color: "text-green-500", bg: "bg-green-50" },
  skill: { icon: Repeat2, color: "text-purple-500", bg: "bg-purple-50" },
  marketplace: {
    icon: ShoppingBag,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const markAsRead = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const getTimeAgo = (date: Date) => {
    const diffMs = Date.now() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return `${Math.floor(diffMins / 1440)}d ago`;
  };

  const filteredNotifications = notifications.filter((n) =>
    filter === "all" ? true : !n.isRead,
  );

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <MainNavbar />

      <div className="md:ml-72">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Bell className="w-6 h-6 text-[#682793]" />
              <h1 className="text-2xl font-bold text-gray-900">
                Notifications
              </h1>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>

            <div className="flex gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-sm text-[#682793] hover:underline"
                >
                  Mark all as read
                </button>
              )}
              <button
                onClick={() => setFilter(filter === "all" ? "unread" : "all")}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                {filter === "all" ? "Show unread only" : "Show all"}
              </button>
            </div>
          </div>

          {/* Notifications List */}
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
              <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No notifications</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredNotifications.map((notification, index) => {
                const Icon = notificationIcons[notification.type].icon;
                const iconColor = notificationIcons[notification.type].color;
                const iconBg = notificationIcons[notification.type].bg;

                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`bg-white rounded-xl p-4 transition-all duration-300 ${
                      notification.isRead
                        ? "border border-gray-100"
                        : "border-l-4 border-l-[#682793] border border-gray-100 shadow-sm"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div className={`p-2 rounded-lg ${iconBg}`}>
                        <Icon className={`w-5 h-5 ${iconColor}`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              {notification.userAvatar && (
                                <Image
                                  src={notification.userAvatar}
                                  alt={notification.userName || "User"}
                                  width={24}
                                  height={24}
                                  className="rounded-full"
                                />
                              )}
                              <p className="text-sm text-gray-700">
                                {notification.message}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-xs text-gray-400 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {getTimeAgo(notification.timestamp)}
                              </span>
                              {!notification.isRead && (
                                <button
                                  onClick={() => markAsRead(notification.id)}
                                  className="text-xs text-[#682793] hover:underline"
                                >
                                  Mark as read
                                </button>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-gray-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
