"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

function Footer() {
  const currentYear = new Date().getFullYear();
  const logoSrc = "/courtechLogo-noBg.png";

  const footerLinks = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "Marketplace", href: "/marketplace" },
      { name: "Skill Exchange", href: "/skill-exchange" },
    ],
    company: [
      { name: "About", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "Careers", href: "/careers" },
      { name: "Contact", href: "/contact" },
    ],
    resources: [
      { name: "Help Center", href: "/help" },
      { name: "Community", href: "/community" },
      { name: "Guidelines", href: "/guidelines" },
      { name: "Status", href: "/status" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
      { name: "Disclaimer", href: "/disclaimer" },
    ],
  };

  const socialLinks = [
    { icon: "🐦", href: "https://twitter.com/courtech", label: "Twitter" },
    { icon: "🐙", href: "https://github.com/courtech", label: "GitHub" },
    {
      icon: "🔗",
      href: "https://linkedin.com/company/courtech",
      label: "LinkedIn",
    },
    { icon: "📧", href: "mailto:hello@courtech.com", label: "Email" },
  ];

  const features = [
    { emoji: "💬", text: "Community Feed" },
    { emoji: "🛒", text: "Marketplace" },
    { emoji: "🤝", text: "Skill Exchange" },
    { emoji: "👥", text: "Networking" },
  ];

  return (
    <footer className="relative w-full bg-gradient-to-b from-gray-50 to-white border-t border-gray-200">
      {/* Decorative Top Gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#682793] via-[#9b4dca] to-[#682793]"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#682793]/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#9b4dca]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-5 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="relative w-10 h-10 transition-transform group-hover:scale-105 duration-300">
                <Image
                  src={logoSrc}
                  alt="Courtech Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
                Courtech
              </span>
            </Link>

            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Where technology meets community. Connect, collaborate, and grow
              together.
            </p>

            {/* Features Tags - Now in a ROW */}
            <div className="flex max-lg:flex-wrap gap-2 mb-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-full"
                >
                  <span className="text-xs">{feature.emoji}</span>
                  <span className="text-xs text-gray-600 whitespace-nowrap">
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-9 h-9 bg-gray-100 hover:bg-gradient-to-r hover:from-[#682793] hover:to-[#9b4dca] rounded-full flex items-center justify-center transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <span className="text-lg group-hover:text-white transition-colors duration-300">
                    {social.icon}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(
            ([category, links], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </h3>
                <ul className="space-y-2">
                  {links.map((link, linkIndex) => (
                    <motion.li
                      key={link.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: linkIndex * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <Link
                        href={link.href}
                        className="text-sm text-gray-500 hover:text-[#682793] transition-colors duration-200 flex items-center gap-1 group"
                      >
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          ✨
                        </span>
                        {link.name}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ),
          )}
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-200"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h4 className="text-sm font-semibold text-gray-900 mb-1">
                Subscribe to our newsletter
              </h4>
              <p className="text-xs text-gray-500">
                Get the latest updates and news straight to your inbox.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-colors duration-200 w-full sm:w-64"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-2 bg-gradient-to-r from-[#682793] to-[#9b4dca] text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all duration-300"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-8 pt-6 border-t border-gray-200"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span>💻</span>
              <span>Built with</span>
              <span className="text-red-500 animate-pulse">❤️</span>
              <span>for the tech community</span>
            </div>

            <p className="text-xs text-gray-400">
              © {currentYear} Courtech. All rights reserved.
            </p>

            {/* Back to Top Button */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1 px-3 py-1 bg-gray-100 hover:bg-gradient-to-r hover:from-[#682793] hover:to-[#9b4dca] rounded-full transition-all duration-300 group text-xs text-gray-600 hover:text-white"
            >
              <span>Back to top</span>
              <span className="group-hover:-translate-y-1 transition-transform duration-300">
                ⬆️
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;
