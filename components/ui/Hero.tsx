"use client";

import React from "react";
import { Button } from "./button";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01FreeIcons,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons";
import { motion } from "framer-motion";

function Hero() {
  const people: string[] = [
    "https://static1.squarespace.com/static/656f4e4dababbd7c042c4946/657236350931ee4538eea52c/65baf15103d8ad2826032a8a/1743469050421/how-to-stop-being-a-people-pleaser-1_1.jpg?format=1500w",
    "https://wp.en.aleteia.org/wp-content/uploads/sites/2/2018/09/web3-happy-people-outside-smile-sun-nature-eduardo-dutra-620857-unsplash.jpg?resize=620,350&q=75",
    "https://www.covenanthouse.org/sites/default/files/styles/805x740/public/2023-08/bipoc-youth.jpg.webp?itok=0gtkoEHM",
  ];

  return (
    <div
      id="/"
      className="relative overflow-hidden bg-linear-to-b from-white via-purple-50/30 to-white"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#682793]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#9b4dca]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 relative z-10">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Badge with animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 px-4 py-2 bg-white/80 backdrop-blur-sm border border-purple-100 rounded-full shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div className="flex items-center justify-center mt-2 mb-2">
              {people.map((person, index) => (
                <img
                  key={index}
                  className="w-8 h-8 rounded-full -ml-2 first:ml-0 object-cover border-2 border-white shadow-sm"
                  src={person}
                  alt={`User ${index + 1}`}
                />
              ))}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-semibold text-[#682793]">2,500+</span>{" "}
              developers, designers & creators building together 🚀
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold max-w-4xl mx-auto">
              <span className="bg-linear-to-r from-[#682793] via-[#9b4dca] to-[#682793] bg-clip-text text-transparent">
                Connect, Trade Skills,
              </span>
              <br />
              <span className="text-gray-900">
                and Build Opportunities in Tech
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-2xl mx-auto"
          >
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Courtech is a community-driven platform where developers,
              designers, and creators can connect, share ideas, exchange skills,
              and discover digital opportunities — all in one place.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-5 mt-10 items-center"
          >
            {/* Join Courtech Button - Primary */}
            <a href="/signup">
              <Button
                size={"lg"}
                variant={"default"}
                className="bg-linear-to-r from-[#682793] to-[#9b4dca] hover:from-[#5a237e] hover:to-[#8a44b5] text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5 group px-8 py-6 text-base font-semibold"
              >
                Join Courtech
                <HugeiconsIcon
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-12"
                  icon={ArrowUpRight01FreeIcons}
                  size={18}
                />
              </Button>
            </a>

            {/* Explore Features Button - Secondary */}
            <a href="#features">
              <Button
                size={"lg"}
                variant={"outline"}
                className="border-1 border-[#682793] bg-transparent text-[#682793]  hover:text-[#682793] transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5 group px-8 py-6 text-base font-semibold"
              >
                Explore Features
                <HugeiconsIcon
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                  icon={InformationCircleIcon}
                  size={18}
                />
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
