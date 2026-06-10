"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Search,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  Phone,
  Video,
  Info,
  ArrowLeft,
  Check,
  CheckCheck,
  Clock,
  Pin,
  Trash2,
  Reply,
  Copy,
  Flag,
  Star,
  UserPlus,
  Bell,
  Archive,
  Users,
  Circle,
  Zap,
  Sparkles,
  X,
  Mic,
  Image as ImageIcon,
  File,
  Gift,
} from "lucide-react";
import MainNavbar from "@/components/ui/MainNavbar";

// Types for messages and conversations
interface Message {
  id: number;
  senderId: number;
  text: string;
  timestamp: Date;
  status: "sent" | "delivered" | "read";
  isOwn: boolean;
  attachments?: {
    type: "image" | "file" | "link";
    url: string;
    name?: string;
  }[];
}

interface Conversation {
  id: number;
  user: {
    id: number;
    name: string;
    role: string;
    avatar: string;
    status: "online" | "offline" | "away";
    lastSeen?: string;
  };
  lastMessage: {
    text: string;
    timestamp: Date;
    isOwn: boolean;
    status: "sent" | "delivered" | "read";
  };
  unreadCount: number;
  isPinned: boolean;
  isMuted: boolean;
  messages: Message[];
}

// Mock conversations data
const initialConversations: Conversation[] = [
  {
    id: 1,
    user: {
      id: 101,
      name: "Ahmed Benali",
      role: "Full Stack Developer",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      status: "online",
    },
    lastMessage: {
      text: "Thanks for your help with React! 🙌",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      isOwn: false,
      status: "read",
    },
    unreadCount: 2,
    isPinned: true,
    isMuted: false,
    messages: [
      {
        id: 1,
        senderId: 101,
        text: "Hey! I saw your post about React. I could really use some help with my project.",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        status: "read",
        isOwn: false,
      },
      {
        id: 2,
        senderId: 1,
        text: "Sure! What specifically are you struggling with?",
        timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
        status: "read",
        isOwn: true,
      },
      {
        id: 3,
        senderId: 101,
        text: "I'm having issues with state management in a large app. Do you have experience with Redux?",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        status: "read",
        isOwn: false,
      },
      {
        id: 4,
        senderId: 1,
        text: "Yes, I've worked with Redux extensively. I can help you set it up properly. When are you free for a call?",
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        status: "read",
        isOwn: true,
      },
      {
        id: 5,
        senderId: 101,
        text: "Thanks for your help with React! 🙌",
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        status: "read",
        isOwn: false,
      },
    ],
  },
  {
    id: 2,
    user: {
      id: 102,
      name: "Sarah Chen",
      role: "UI/UX Designer",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
      status: "offline",
      lastSeen: "2 hours ago",
    },
    lastMessage: {
      text: "I love your design system! Can you share the Figma file?",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isOwn: true,
      status: "delivered",
    },
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    messages: [
      {
        id: 1,
        senderId: 1,
        text: "Hey Sarah! I saw your portfolio. Amazing work!",
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        status: "read",
        isOwn: true,
      },
      {
        id: 2,
        senderId: 102,
        text: "Thank you so much! I really appreciate that 🙏",
        timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000),
        status: "read",
        isOwn: false,
      },
      {
        id: 3,
        senderId: 1,
        text: "I love your design system! Can you share the Figma file?",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        status: "delivered",
        isOwn: true,
      },
    ],
  },
  {
    id: 3,
    user: {
      id: 103,
      name: "Yassine Mansouri",
      role: "Backend Engineer",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
      status: "online",
    },
    lastMessage: {
      text: "The API is ready for testing. Let me know when you're available!",
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      isOwn: false,
      status: "read",
    },
    unreadCount: 1,
    isPinned: true,
    isMuted: false,
    messages: [
      {
        id: 1,
        senderId: 103,
        text: "Hey! I finished the backend API for our project.",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        status: "read",
        isOwn: false,
      },
      {
        id: 2,
        senderId: 1,
        text: "Awesome! Can you share the documentation?",
        timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
        status: "read",
        isOwn: true,
      },
      {
        id: 3,
        senderId: 103,
        text: "The API is ready for testing. Let me know when you're available!",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        status: "read",
        isOwn: false,
      },
    ],
  },
  {
    id: 4,
    user: {
      id: 104,
      name: "Nadia Tazi",
      role: "Mobile Developer",
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
      status: "offline",
      lastSeen: "5 minutes ago",
    },
    lastMessage: {
      text: "The React Native app is coming along great!",
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      isOwn: true,
      status: "read",
    },
    unreadCount: 0,
    isPinned: false,
    isMuted: true,
    messages: [
      {
        id: 1,
        senderId: 1,
        text: "How's the mobile app development going?",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        status: "read",
        isOwn: true,
      },
      {
        id: 2,
        senderId: 104,
        text: "Going well! Just finishing up the navigation setup.",
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        status: "read",
        isOwn: false,
      },
      {
        id: 3,
        senderId: 1,
        text: "The React Native app is coming along great!",
        timestamp: new Date(Date.now() - 10 * 60 * 1000),
        status: "read",
        isOwn: true,
      },
    ],
  },
];

export default function MessagesPage() {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedConversation?.messages]);

  // Focus input when conversation changes
  useEffect(() => {
    if (selectedConversation && inputRef.current) {
      inputRef.current.focus();
    }
  }, [selectedConversation]);

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const newMessage: Message = {
      id: selectedConversation.messages.length + 1,
      senderId: 1,
      text: messageInput,
      timestamp: new Date(),
      status: "sent",
      isOwn: true,
    };

    // Update conversation with new message
    const updatedConversations = conversations.map((conv) => {
      if (conv.id === selectedConversation.id) {
        return {
          ...conv,
          messages: [...conv.messages, newMessage],
          lastMessage: {
            text: messageInput,
            timestamp: new Date(),
            isOwn: true,
            status: "sent" as const,
          },
          unreadCount: 0,
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setSelectedConversation({
      ...selectedConversation,
      messages: [...selectedConversation.messages, newMessage],
      lastMessage: {
        text: messageInput,
        timestamp: new Date(),
        isOwn: true,
        status: "sent" as const,
      },
      unreadCount: 0,
    });
    setMessageInput("");
    setReplyingTo(null);

    // Simulate reply after 1 second
    setTimeout(() => {
      simulateReply(selectedConversation.id);
    }, 1000);
  };

  const simulateReply = (conversationId: number) => {
    const replyTexts = [
      "That sounds great! 👍",
      "Thanks for sharing!",
      "I'll check it out.",
      "Let's discuss more tomorrow.",
      "Awesome work! 🚀",
    ];
    const randomReply =
      replyTexts[Math.floor(Math.random() * replyTexts.length)];

    const updatedConversations = conversations.map((conv) => {
      if (conv.id === conversationId) {
        const replyMessage: Message = {
          id: conv.messages.length + 1,
          senderId: conv.user.id,
          text: randomReply,
          timestamp: new Date(),
          status: "read",
          isOwn: false,
        };
        return {
          ...conv,
          messages: [...conv.messages, replyMessage],
          lastMessage: {
            text: randomReply,
            timestamp: new Date(),
            isOwn: false,
            status: "read" as const,
          },
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    if (selectedConversation?.id === conversationId) {
      setSelectedConversation((prev) => {
        if (!prev) return null;
        const replyMessage: Message = {
          id: prev.messages.length + 1,
          senderId: prev.user.id,
          text: randomReply,
          timestamp: new Date(),
          status: "read",
          isOwn: false,
        };
        return {
          ...prev,
          messages: [...prev.messages, replyMessage],
          lastMessage: {
            text: randomReply,
            timestamp: new Date(),
            isOwn: false,
            status: "read" as const,
          },
        };
      });
    }
  };

  const formatTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return formatTime(date);
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString();
    }
  };

  const getStatusIcon = (status: "sent" | "delivered" | "read") => {
    switch (status) {
      case "sent":
        return <Clock className="w-3 h-3" />;
      case "delivered":
        return <Check className="w-3 h-3" />;
      case "read":
        return <CheckCheck className="w-3 h-3 text-blue-500" />;
    }
  };

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.user.role.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/20">
      <MainNavbar />

      {/* Main Content Area */}
      <div className="md:ml-72">
        <div className="h-screen flex flex-col">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
                  Messages
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  Connect with your community
                </p>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Users className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </motion.div>

          <div className="flex-1 flex overflow-hidden">
            {/* Conversations List */}
            <div
              className={`${showMobileChat ? "hidden" : "flex"} md:flex w-full md:w-96 flex-col border-r border-gray-200 bg-white`}
            >
              {/* Search Bar */}
              <div className="p-4 border-b border-gray-100">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                  />
                </div>
              </div>

              {/* Conversations */}
              <div className="flex-1 overflow-y-auto">
                {filteredConversations.map((conversation, index) => (
                  <motion.button
                    key={conversation.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => {
                      setSelectedConversation(conversation);
                      setShowMobileChat(true);
                    }}
                    className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-all duration-300 border-b border-gray-100 ${
                      selectedConversation?.id === conversation.id
                        ? "bg-purple-50"
                        : ""
                    }`}
                  >
                    {/* Avatar */}
                    <div className="relative flex-shrink-0">
                      <Image
                        src={conversation.user.avatar}
                        alt={conversation.user.name}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                      />
                      {conversation.user.status === "online" && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-gray-900 truncate">
                          {conversation.user.name}
                        </p>
                        <p className="text-xs text-gray-400 flex-shrink-0">
                          {formatDate(conversation.lastMessage.timestamp)}
                        </p>
                      </div>
                      <p className="text-xs text-gray-500 mb-1 truncate">
                        {conversation.user.role}
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm text-gray-500 truncate flex-1">
                          {conversation.lastMessage.isOwn && "You: "}
                          {conversation.lastMessage.text}
                        </p>
                        {conversation.unreadCount > 0 && (
                          <span className="flex-shrink-0 w-5 h-5 bg-[#682793] text-white text-xs rounded-full flex items-center justify-center">
                            {conversation.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>

                    {conversation.isPinned && (
                      <Pin className="w-3 h-3 text-gray-400 flex-shrink-0" />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            {selectedConversation ? (
              <div
                className={`${showMobileChat ? "flex" : "hidden"} md:flex flex-1 flex-col bg-white`}
              >
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setShowMobileChat(false)}
                      className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <Image
                      src={selectedConversation.user.avatar}
                      alt={selectedConversation.user.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {selectedConversation.user.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            selectedConversation.user.status === "online"
                              ? "bg-green-500"
                              : "bg-gray-400"
                          }`}
                        />
                        <p className="text-xs text-gray-500">
                          {selectedConversation.user.status === "online"
                            ? "Online"
                            : `Last seen ${selectedConversation.user.lastSeen || "recently"}`}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Phone className="w-5 h-5 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Video className="w-5 h-5 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Info className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {selectedConversation.messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.02 }}
                      className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] ${message.isOwn ? "items-end" : "items-start"} flex flex-col`}
                      >
                        <div
                          className={`px-4 py-2 rounded-2xl ${
                            message.isOwn
                              ? "bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          <p className="text-sm whitespace-pre-wrap">
                            {message.text}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <p className="text-xs text-gray-400">
                            {formatTime(message.timestamp)}
                          </p>
                          {message.isOwn && getStatusIcon(message.status)}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Reply Indicator */}
                {replyingTo && (
                  <div className="px-4 pt-2 border-t border-gray-100">
                    <div className="bg-gray-50 rounded-lg p-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Reply className="w-4 h-4 text-gray-500" />
                        <div>
                          <p className="text-xs text-gray-500">Replying to</p>
                          <p className="text-sm text-gray-700">
                            {replyingTo.text}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setReplyingTo(null)}
                        className="p-1 hover:bg-gray-200 rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Paperclip className="w-5 h-5 text-gray-500" />
                    </button>
                    <div className="flex-1 relative">
                      <input
                        ref={inputRef}
                        type="text"
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyPress={(e) =>
                          e.key === "Enter" && handleSendMessage()
                        }
                        placeholder="Type a message..."
                        className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                      />
                      <button
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded"
                      >
                        <Smile className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                    <button
                      onClick={handleSendMessage}
                      disabled={!messageInput.trim()}
                      className="p-2 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg hover:shadow-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex flex-1 items-center justify-center bg-gray-50">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    Select a conversation
                  </h3>
                  <p className="text-sm text-gray-500">
                    Choose a conversation from the list to start messaging
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
