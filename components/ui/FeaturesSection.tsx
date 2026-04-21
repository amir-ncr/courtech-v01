"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Newspaper,
  ShoppingBag,
  Handshake,
  UserCircle,
  MessageCircle,
  Heart,
  TrendingUp,
  Sparkles,
  Users,
  Star,
  Zap,
} from "lucide-react";

function FeaturesSection() {
  const features = [
    {
      icon: Newspaper,
      title: "Community Feed",
      description:
        "Share what you build and stay connected with other creators in tech.",
      items: ["Projects", "Ideas", "Tech news", "Questions", "Opportunities"],
      highlight: "Engage through comments, reactions, and discussions.",
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
      iconBg: "bg-blue-100",
    },
    {
      icon: ShoppingBag,
      title: "Marketplace",
      description:
        "Buy and sell digital services in a trusted tech environment.",
      items: [
        "Website development",
        "UI/UX design",
        "Automation tools",
        "Coding help",
        "Digital assets",
      ],
      highlight: "Turn your skills into real value.",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50",
      iconBg: "bg-green-100",
    },
    {
      icon: Handshake,
      title: "Skill Exchange",
      description: "Swap skills directly with other members — no money needed.",
      items: [
        "React for UI design",
        "English for programming help",
        "Branding for backend setup",
      ],
      highlight: "Mutual growth through collaboration.",
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
      iconBg: "bg-purple-100",
    },
    {
      icon: UserCircle,
      title: "Profiles",
      description: "Build your professional identity in the tech community.",
      items: ["Skills", "Projects", "Experience", "Reputation"],
      highlight: "Let others discover what you can offer.",
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-50 to-red-50",
      iconBg: "bg-orange-100",
    },
  ];

  const benefits = [
    { icon: Users, text: "Active Community", color: "text-blue-600" },
    { icon: TrendingUp, text: "Grow Together", color: "text-green-600" },
    { icon: Star, text: "Build Reputation", color: "text-purple-600" },
    { icon: Zap, text: "Fast Collaboration", color: "text-yellow-600" },
  ];

  return (
    <section
      id="features"
      className="relative w-full py-24 overflow-hidden bg-linear-to-b from-white via-purple-50/20 to-white"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#682793]/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-[#9b4dca]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-5 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-linear-to-r from-[#682793]/10 to-[#9b4dca]/10 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-[#682793]" />
            <span className="text-sm font-medium text-[#682793]">
              Platform Features
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Everything you need to{" "}
            <span className="bg-linear-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
              connect and collaborate
            </span>
          </h2>

          <div className="h-1 w-20 bg-linear-to-r from-[#682793] to-[#9b4dca] rounded-full mx-auto mt-6"></div>

          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto leading-relaxed">
            Courtech brings community, collaboration, and opportunity into one
            unified platform built for tech creators.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* Card Background Gradient */}
              <div className="absolute inset-0 bg-linear-to-r from-[#682793] to-[#9b4dca] rounded-2xl blur opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>

              <div className="relative bg-white rounded-2xl border border-gray-100 hover:border-[#682793]/30 transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden">
                {/* Decorative top bar */}
                <div
                  className={`h-1 w-full bg-linear-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>

                <div className="p-6 md:p-8">
                  {/* Header with Icon */}
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className={`p-3 ${feature.iconBg} rounded-xl group-hover:scale-110 transition-transform duration-300`}
                    >
                      <feature.icon
                        className={`w-6 h-6 bg-linear-to-r ${feature.gradient} bg-clip-text text-transparent`}
                      />
                    </div>
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="opacity-0 group-hover:opacity-100"
                    >
                      <Sparkles className="w-5 h-5 text-[#682793]" />
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#682793] transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {feature.description}
                  </p>

                  {/* Items List */}
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#682793] rounded-full"></span>
                      {feature.title === "Skill Exchange"
                        ? "Examples:"
                        : feature.title === "Profiles"
                          ? "Showcase:"
                          : feature.title === "Marketplace"
                            ? "Offer or discover:"
                            : "Post:"}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {feature.items.map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                          viewport={{ once: true }}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <div
                            className={`w-1 h-1 bg-linear-to-r ${feature.gradient} rounded-full`}
                          ></div>
                          <span>{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Highlight */}
                  <div
                    className={`mt-4 pt-4 border-t border-gray-100 flex items-center gap-2`}
                  >
                    <Heart
                      className={`w-4 h-4 bg-linear-to-r ${feature.gradient} bg-clip-text text-transparent`}
                    />
                    <p className="text-sm font-medium text-gray-700">
                      {feature.highlight}
                    </p>
                  </div>
                </div>

                {/* Hover Arrow Indicator */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <div className="w-8 h-8 bg-[#682793]/10 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-[#682793]" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-linear-to-r from-[#682793]/5 via-[#9b4dca]/5 to-[#682793]/5 rounded-2xl p-8 backdrop-blur-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="inline-flex p-3 bg-white rounded-full shadow-md mb-3">
                    <benefit.icon className={`w-6 h-6 ${benefit.color}`} />
                  </div>
                  <p className="text-sm font-semibold text-gray-700">
                    {benefit.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        ></motion.div>
      </div>
    </section>
  );
}

export default FeaturesSection;
