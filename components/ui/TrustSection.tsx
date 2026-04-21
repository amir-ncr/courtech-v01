"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Code2,
  ShoppingCart,
  Users,
  Sparkles,
  Rocket,
  ArrowRight,
  Heart,
  Zap,
} from "lucide-react";

function TrustValueSection() {
  const features = [
    {
      icon: Lightbulb,
      text: "Share ideas",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50",
      description: "Exchange innovative concepts and get feedback",
    },
    {
      icon: Code2,
      text: "Exchange skills",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      description: "Learn from peers and share your expertise",
    },
    {
      icon: ShoppingCart,
      text: "Buy & sell services",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50",
      description: "Monetize your skills and find quality services",
    },
    {
      icon: Users,
      text: "Build real connections",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      description: "Network with like-minded tech creators",
    },
  ];

  const stats = [
    { value: "2,500+", label: "Active Members", icon: Users },
    { value: "50+", label: "Skills Exchanged", icon: Code2 },
    { value: "100+", label: "Projects Launched", icon: Rocket },
    { value: "95%", label: "Satisfaction Rate", icon: Heart },
  ];

  return (
    <section className="relative w-full py-24 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#682793]/5 via-transparent to-[#9b4dca]/5"></div>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#682793]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#9b4dca]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-5 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-[#682793]/10 to-[#9b4dca]/10 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-[#682793]" />
            <span className="text-sm font-medium text-[#682793]">
              Why Choose Courtech
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Built for the{" "}
            <span className="bg-gradient-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
              next generation
            </span>
            <br />
            of tech creators.
          </h2>

          <div className="h-1 w-20 bg-gradient-to-r from-[#682793] to-[#9b4dca] rounded-full mx-auto mt-6"></div>

          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto leading-relaxed">
            Courtech is where developers, designers, and creators come together
            to share ideas, exchange skills, and build real opportunities.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#682793] to-[#9b4dca] rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#682793]/30 transition-all duration-300 shadow-sm hover:shadow-xl">
                {/* Icon */}
                <div
                  className={`w-14 h-14 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <div
                    className={`bg-gradient-to-r ${feature.color} bg-clip-text`}
                  >
                    <feature.icon className="w-7 h-7 text-[#682793] group-hover:text-[#9b4dca] transition-colors duration-300" />
                  </div>
                </div>

                {/* Text */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#682793] transition-colors duration-300">
                  {feature.text}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Arrow */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <ArrowRight className="w-5 h-5 text-[#682793]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="inline-flex p-3 bg-gradient-to-r from-[#682793]/10 to-[#9b4dca]/10 rounded-full mb-3">
                  <stat.icon className="w-6 h-6 text-[#682793]" />
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#682793] to-[#9b4dca] rounded-2xl blur-xl opacity-20"></div>
          <div className="relative bg-gradient-to-r from-[#682793] to-[#9b4dca] rounded-2xl p-8 md:p-12 text-center overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

            <Zap className="w-12 h-12 text-white/80 mx-auto mb-4" />
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Ready to start your journey?
            </h3>
            <p className="text-white/90 max-w-md mx-auto mb-6">
              Join thousands of creators already building their future on
              Courtech
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-[#682793] font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2 group"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </div>
        </motion.div>

        {/* Bottom Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-gray-300"></span>
            One platform. One community. Endless opportunities.
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-gray-300"></span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default TrustValueSection;
