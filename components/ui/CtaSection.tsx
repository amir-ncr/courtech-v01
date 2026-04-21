"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "./button";
import {
  ArrowRight,
  Rocket,
  Sparkles,
  Users,
  Code,
  Star,
  Zap,
  ChevronRight,
} from "lucide-react";

function CTASection() {
  const floatingIcons = [
    { icon: Code, delay: 0, x: "-20%", y: "20%", size: 24 },
    { icon: Users, delay: 2, x: "15%", y: "-15%", size: 32 },
    { icon: Star, delay: 1, x: "-10%", y: "-25%", size: 20 },
    { icon: Zap, delay: 3, x: "25%", y: "10%", size: 28 },
    { icon: Rocket, delay: 1.5, x: "-30%", y: "-10%", size: 36 },
    { icon: Sparkles, delay: 2.5, x: "20%", y: "30%", size: 18 },
  ];

  const benefits = [
    "Free to join",
    "Connect with peers",
    "Share your skills",
    "Grow your network",
  ];

  return (
    <section className="relative w-full py-28 overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#682793] via-[#8a3bb8] to-[#9b4dca]">
        {/* Simple dot pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Floating Animated Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingIcons.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.1, 1],
              x: [0, 10, -10, 0],
              y: [0, -10, 10, 0],
            }}
            transition={{
              duration: 6,
              delay: item.delay,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute text-white/10"
            style={{
              left: item.x,
              top: item.y,
              transform: `translate(${item.x}, ${item.y})`,
            }}
          >
            <item.icon size={item.size} />
          </motion.div>
        ))}
      </div>

      {/* Content Container */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6 border border-white/30"
        >
          <Sparkles className="w-4 h-4 text-white" />
          <span className="text-sm font-medium text-white">
            Join the movement
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white">
            Your next opportunity
            <br />
            <span className="relative inline-block mt-2">
              could start here
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute bottom-0 left-0 h-3 bg-white/30 rounded-full -z-10"
                style={{ width: "100%" }}
              />
            </span>
          </h2>
        </motion.div>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed"
        >
          Join a growing community of developers, designers, and creators
          building the future through technology.
        </motion.p>

        {/* Benefits List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
              viewport={{ once: true }}
              className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/90 text-sm font-medium flex items-center gap-2"
            >
              <Sparkles className="w-3 h-3 text-white/70" />
              {benefit}
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* Primary CTA - Get Started */}
          <motion.a
            href="/signup"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size={"lg"}
              className="bg-white text-[#682793] hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 px-8 py-6 text-base font-semibold group"
            >
              Get Started Today
              <Rocket className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </Button>
          </motion.a>

          {/* Secondary CTA - Learn More (Fixed) */}
          <motion.a
            href="#features"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size={"lg"}
              variant={"outline"}
              className="border-2 border-white bg-white/10 text-white hover:bg-white hover:text-[#682793] transition-all duration-300 px-8 py-6 text-base font-semibold group"
            >
              Learn More
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </motion.a>
        </motion.div>

        {/* Social Proof / Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-white/20"
        >
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">
                2,500+
              </div>
              <div className="text-sm text-white/70 mt-1">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">
                50+
              </div>
              <div className="text-sm text-white/70 mt-1">Skills Exchanged</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">
                100+
              </div>
              <div className="text-sm text-white/70 mt-1">
                Projects Launched
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [2, 12, 2] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white/50 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTASection;
