"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { Button } from "./button";
import { Menu, X, LogIn } from "lucide-react"; // Added LogIn icon

const LandingPageNav = () => {
  const logoSrc = "/courtechLogo-noBg.png";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-lg"
            : "bg-white shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <Image
                src={logoSrc}
                alt="Courtech Logo"
                width={40}
                height={40}
                className="transition-transform group-hover:scale-105"
              />
              <span className="font-bold text-xl bg-gradient-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
                Courtech
              </span>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex gap-8">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-700 hover:text-[#682793] transition-colors duration-200 font-medium relative group"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#682793] transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center gap-3">
              {/* Login Button */}
              <Link href="/login">
                <Button
                  variant="outline"
                  className="border-[#682793] text-[#682793] hover:bg-[#682793] hover:text-white transition-all duration-300"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Login
                </Button>
              </Link>

              {/* Get Started Button */}
              <Link href="/signup">
                <Button className="bg-gradient-to-r from-[#682793] to-[#9b4dca] hover:from-[#5a237e] hover:to-[#8a44b5] transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden absolute w-full bg-white shadow-lg transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 text-gray-700 hover:text-[#682793] hover:bg-gray-50 rounded-lg transition-colors font-medium"
              >
                {item.name}
              </Link>
            ))}

            {/* Mobile Login Button */}
            <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
              <Button
                variant="outline"
                className="w-full border-[#682793] text-[#682793] hover:bg-[#682793] hover:text-white transition-all duration-300 mb-3"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Login
              </Button>
            </Link>

            {/* Mobile Get Started Button */}
            <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full bg-gradient-to-r from-[#682793] to-[#9b4dca] hover:from-[#5a237e] hover:to-[#8a44b5]">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content from going under fixed navbar */}
      <div className="h-16"></div>
    </>
  );
};

export default LandingPageNav;
