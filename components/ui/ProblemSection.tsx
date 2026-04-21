"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Zap,
  Users,
  Lightbulb,
  TrendingUp,
  MessageCircle,
  Briefcase,
  HelpCircle,
} from "lucide-react";

function ProblemSection() {
  const problems = [
    {
      icon: MessageCircle,
      text: "Social media for networking",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Briefcase,
      text: "Freelance platforms for work",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: HelpCircle,
      text: "Forums for questions and support",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: ShoppingBag,
      text: "Marketplaces for tools and services",
      color: "from-purple-500 to-pink-500",
    },
  ];

  const impacts = [
    {
      icon: Zap,
      text: "Losing time switching between platforms",
      emoji: "⚡",
      color: "text-yellow-500",
    },
    {
      icon: Users,
      text: "Missing real collaboration opportunities",
      emoji: "🤝",
      color: "text-blue-500",
    },
    {
      icon: Lightbulb,
      text: "Hard to build a strong tech identity",
      emoji: "💡",
      color: "text-purple-500",
    },
    {
      icon: TrendingUp,
      text: "No unified space for growth",
      emoji: "📉",
      color: "text-red-500",
    },
  ];

  return (
    <section className="relative w-full py-24 overflow-hidden bg-linear-to-b from-white via-purple-50/20 to-white">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-[#682793]/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-[#9b4dca]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-5 relative z-10">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="bg-linear-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
              Why Courtech?
            </span>
          </h2>

          <div className="h-1 w-20 bg-linear-to-r from-[#682793] to-[#9b4dca] rounded-full mx-auto mt-4"></div>

          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
            Today&apos;s tech creators are forced to use multiple disconnected
            platforms just to build, connect, and find opportunities.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 mt-16">
          {/* Left side - The Problem */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">The Problem</h3>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Developers, designers, and creators don&apos;t have a single place
              to manage their tech journey. Instead, they switch between
              different platforms for every need.
            </p>

            <div className="space-y-3 mt-6">
              {problems.map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-100 hover:border-[#682793]/30 hover:shadow-md transition-all duration-300 group"
                >
                  <div
                    className={`p-2 bg-linear-to-r ${problem.color} rounded-lg bg-opacity-10`}
                  >
                    <problem.icon className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-gray-700 group-hover:text-[#682793] transition-colors duration-300">
                    {problem.text}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              viewport={{ once: true }}
              className="font-semibold text-gray-900 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg mt-6"
            >
              This creates fragmentation, wasted time, and missed opportunities.
            </motion.p>
          </motion.div>

          {/* Right side - The Impact */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">The Impact</h3>
            </div>

            <div className="space-y-4">
              {impacts.map((impact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="group relative overflow-hidden p-5 bg-white border-2 border-gray-100 rounded-xl hover:border-[#682793]/30 hover:shadow-lg transition-all duration-300"
                >
                  {/* Gradient background on hover */}
                  <div className="absolute inset-0 bg-linear-to-r from-[#682793]/0 to-[#9b4dca]/0 group-hover:from-[#682793]/5 group-hover:to-[#9b4dca]/5 transition-all duration-300"></div>

                  <div className="relative flex items-center gap-4">
                    <div className="text-3xl">{impact.emoji}</div>
                    <div className="flex-1">
                      <p className="text-gray-700 font-medium group-hover:text-[#682793] transition-colors duration-300">
                        {impact.text}
                      </p>
                    </div>
                    <impact.icon
                      className={`w-5 h-5 ${impact.color} opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Solution Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center relative"
        >
          {/* Decorative elements */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-32 h-32 bg-linear-to-r from-[#682793]/10 to-[#9b4dca]/10 rounded-full blur-2xl"></div>

          <div className="relative">
            <div className="inline-block">
              <h3 className="text-3xl md:text-4xl py-2 font-bold bg-linear-to-r from-[#682793] via-[#9b4dca] to-[#682793] bg-clip-text text-transparent">
                Courtech changes that.
              </h3>
              <div className="h-0.5 w-full bg-linear-to-r from-transparent via-[#9b4dca] to-transparent mt-2"></div>
            </div>

            <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto leading-relaxed">
              Courtech brings community, collaboration, skill exchange, and
              digital opportunities into one unified platform built for tech
              creators.
            </p>

            {/* Animated button or indicator */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex justify-center mt-8"
            >
              <div className="w-8 h-12 border-2 border-[#682793]/30 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-[#682793] rounded-full mt-2 animate-bounce"></div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Import ShoppingBag if not already imported
import { ShoppingBag } from "lucide-react";

export default ProblemSection;
