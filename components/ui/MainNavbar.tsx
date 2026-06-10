"use client";
import { logout } from "../../lib/supabase/actions";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  User,
  Repeat2,
  LogOut,
  ShoppingBag,
  MessageSquare,
  Bell,
  Settings,
  Sparkles,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { label: "Feed", href: "/feed", icon: Home },
  { label: "Marketplace", href: "/marketplace", icon: ShoppingBag },
  { label: "Skill Exchange", href: "/skills", icon: Repeat2 },
  { label: "Messages", href: "/messages", icon: MessageSquare },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Account", href: "/account", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function MainNavbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const user = {
    name: "Mohamed Amir",
    role: "Frontend Developer",
    // ⬇️ UPDATE THIS URL with your Instagram image link
    avatar:
      "https://instagram.faae2-1.fna.fbcdn.net/v/t51.82787-19/673131668_18084967133625837_1485481646092705360_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.faae2-1.fna.fbcdn.net&_nc_cat=109&_nc_oc=Q6cZ2gGA4dwuLFTvQRY-gbI64JOl8zvApHftE4btWZkvNzWbOamHbKwWAQHbt9hvOLU1ckY&_nc_ohc=IQU0I4ZukEgQ7kNvwHuldB5&_nc_gid=1X21pkGVD47e_AZAHrb9cw&edm=ALGbJPMBAAAA&ccb=7-5&oh=00_Af2q3FBENayQsydfxsBtVi6K6wVgLoA3emLhZjeKDubbHw&oe=69F5EB2A&_nc_sid=7d3ac5",
    joinedDate: "Jan 2024",
  };

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* Mobile menu button */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg bg-white shadow-lg border border-gray-100 hover:bg-gray-50 transition-all duration-300"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5 text-[#682793]" />
          ) : (
            <Menu className="w-5 h-5 text-[#682793]" />
          )}
        </button>
      </div>

      {/* Sidebar - fixed height, no scroll */}
      <aside
        className={`
          fixed left-0 top-0 h-screen w-72 bg-linear-to-b from-white via-purple-50/30 to-white 
          border-r border-gray-200 flex flex-col justify-between transition-all duration-300 z-40
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Decorative top bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-[#682793] via-[#9b4dca] to-[#682793]"></div>

        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="px-5 pt-6 pb-4 border-b border-gray-100">
            <Link href="/feed" className="flex items-center gap-2 group">
              <div className="relative w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md overflow-hidden">
                <Image
                  src="/courtechLogo-noBg.png"
                  alt="Courtech"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <div>
                <span className="text-lg font-bold bg-linear-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent block leading-tight">
                  Courtech
                </span>
                <span className="text-[10px] text-gray-400">
                  Tech community
                </span>
              </div>
            </Link>
          </div>

          {/* User Profile */}
          <div className="px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={44}
                  height={44}
                  className="rounded-full object-cover border-2 border-white shadow-md"
                />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm truncate">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500 truncate">{user.role}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Sparkles className="w-3 h-3 text-[#682793]" />
                  <p className="text-[10px] text-gray-400 truncate">
                    {user.joinedDate}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation - all items visible without scroll */}
          <nav className="flex-1 px-3 py-4">
            <div className="space-y-1">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className={`
                        flex items-center justify-between rounded-lg px-3 py-2 transition-all duration-300
                        ${
                          active
                            ? "bg-linear-to-r from-[#682793]/10 to-[#9b4dca]/10 text-[#682793] shadow-sm"
                            : "text-gray-600 hover:bg-gray-50 hover:text-[#682793]"
                        }
                      `}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`
                            p-1 rounded-md transition-all duration-300
                            ${
                              active
                                ? "bg-linear-to-r from-[#682793] to-[#9b4dca] text-white"
                                : "text-gray-400 group-hover:text-[#682793]"
                            }
                          `}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-medium">
                          {item.label}
                        </span>
                      </div>
                      {active ? (
                        <motion.div
                          layoutId="active-nav"
                          className="w-1 h-5 bg-linear-to-r from-[#682793] to-[#9b4dca] rounded-full"
                        />
                      ) : (
                        <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </nav>

          {/* Logout button */}
          {/* Logout button */}
          <div className="p-4 border-t border-gray-100">
            <form action={logout}>
              <motion.button
                type="submit"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100 transition-all duration-300 group"
              >
                <LogOut className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                Logout
              </motion.button>
            </form>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main content spacer */}
      <div className="md:ml-72">{/* Your main page content goes here */}</div>
    </>
  );
}
