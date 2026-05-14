"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Settings,
  User,
  Bell,
  Lock,
  Palette,
  Globe,
  Shield,
  BellRing,
  Mail,
  MessageSquare,
  Eye,
  EyeOff,
  Save,
  CheckCircle,
  Moon,
  Sun,
  Monitor,
  Languages,
  CreditCard,
  Key,
  Trash2,
  AlertCircle,
  Smartphone,
  LogOut,
  HelpCircle,
  ChevronRight,
  ShieldCheck,
  Database,
  Download,
  Mail as MailIcon,
  Phone,
} from "lucide-react";
import MainNavbar from "@/components/ui/MainNavbar";

// Mock user data
const userData = {
  name: "Mohamed Amir",
  email: "mohamed@courtech.com",
  username: "@mohamed_amir",
  phone: "+212 6XX XXX XXX",
  language: "English",
  timezone: "Casablanca (GMT+1)",
  emailNotifications: true,
  pushNotifications: true,
  smsNotifications: false,
  marketingEmails: false,
  twoFactorEnabled: false,
  theme: "light",
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Form states
  const [name, setName] = useState(userData.name);
  const [email, setEmail] = useState(userData.email);
  const [phone, setPhone] = useState(userData.phone);
  const [language, setLanguage] = useState(userData.language);
  const [timezone, setTimezone] = useState(userData.timezone);
  const [emailNotif, setEmailNotif] = useState(userData.emailNotifications);
  const [pushNotif, setPushNotif] = useState(userData.pushNotifications);
  const [smsNotif, setSmsNotif] = useState(userData.smsNotifications);
  const [marketingEmails, setMarketingEmails] = useState(
    userData.marketingEmails,
  );
  const [twoFactor, setTwoFactor] = useState(userData.twoFactorEnabled);
  const [theme, setTheme] = useState(userData.theme);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "account", label: "Account", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "privacy", label: "Privacy", icon: Shield },
    { id: "language", label: "Language", icon: Languages },
  ];

  const languages = ["English", "Arabic", "French", "Spanish"];
  const timezones = [
    "Casablanca (GMT+1)",
    "Paris (GMT+1)",
    "London (GMT+0)",
    "New York (GMT-5)",
    "Dubai (GMT+4)",
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-purple-50/20">
      <MainNavbar />

      {/* Main Content Area */}
      <div className="md:ml-72">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3">
              <Settings className="w-8 h-8 text-[#682793]" />
              <div>
                <h1 className="text-2xl font-bold bg-linear-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
                  Settings
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  Manage your account preferences
                </p>
              </div>
            </div>
          </motion.div>

          {/* Success Message */}
          {saved && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-700"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Settings saved successfully!</span>
            </motion.div>
          )}

          <div className="flex flex-col md:flex-row gap-6">
            {/* Sidebar */}
            <div className="md:w-64 shrink-0">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm sticky top-20">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-300 ${
                        activeTab === tab.id
                          ? "bg-linear-to-r from-[#682793]/10 to-[#9b4dca]/10 text-[#682793] border-r-2 border-[#682793]"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Profile Settings */}
              {activeTab === "profile" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Profile Information
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Update your profile details
                    </p>
                  </div>

                  <div className="p-6 space-y-5">
                    {/* Avatar */}
                    <div className="flex items-center gap-4">
                      <Image
                        src="/avatar.png"
                        alt="Avatar"
                        width={64}
                        height={64}
                        className="rounded-full object-cover"
                      />
                      <button className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-700">
                        Change Avatar
                      </button>
                    </div>

                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="p-6 bg-gray-50 border-t border-gray-100">
                    <button
                      onClick={handleSave}
                      className="px-6 py-2 bg-linear-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Account Settings */}
              {activeTab === "account" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Account Security
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Manage your password and security settings
                    </p>
                  </div>

                  <div className="p-6 space-y-5">
                    {/* Current Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Current Password
                      </label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                      />
                    </div>

                    {/* New Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                      />
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793] transition-all duration-300"
                      />
                    </div>

                    {/* Two Factor Authentication */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <p className="font-medium text-gray-900">
                          Two-Factor Authentication
                        </p>
                        <p className="text-sm text-gray-500">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                      <button
                        onClick={() => setTwoFactor(!twoFactor)}
                        className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
                          twoFactor ? "bg-[#682793]" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                            twoFactor ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="p-6 bg-gray-50 border-t border-gray-100">
                    <button
                      onClick={handleSave}
                      className="px-6 py-2 bg-linear-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Update Password
                    </button>
                  </div>

                  {/* Danger Zone */}
                  <div className="p-6 border-t border-red-100 bg-red-50">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="w-5 h-5 text-red-500" />
                      <h3 className="font-semibold text-red-600">
                        Danger Zone
                      </h3>
                    </div>
                    <p className="text-sm text-red-600 mb-4">
                      Once you delete your account, there is no going back. This
                      action cannot be undone.
                    </p>
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-100 transition-all duration-300 flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Account
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Notifications Settings */}
              {activeTab === "notifications" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Notification Preferences
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Choose what notifications you want to receive
                    </p>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {/* Email Notifications */}
                    <div className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MailIcon className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900">
                            Email Notifications
                          </p>
                          <p className="text-sm text-gray-500">
                            Receive notifications via email
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setEmailNotif(!emailNotif)}
                        className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
                          emailNotif ? "bg-[#682793]" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                            emailNotif ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Push Notifications */}
                    <div className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <BellRing className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900">
                            Push Notifications
                          </p>
                          <p className="text-sm text-gray-500">
                            Receive push notifications on your device
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setPushNotif(!pushNotif)}
                        className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
                          pushNotif ? "bg-[#682793]" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                            pushNotif ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>

                    {/* SMS Notifications */}
                    <div className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900">
                            SMS Notifications
                          </p>
                          <p className="text-sm text-gray-500">
                            Receive notifications via SMS
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSmsNotif(!smsNotif)}
                        className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
                          smsNotif ? "bg-[#682793]" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                            smsNotif ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Marketing Emails */}
                    <div className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MessageSquare className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900">
                            Marketing Emails
                          </p>
                          <p className="text-sm text-gray-500">
                            Receive updates about new features and offers
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setMarketingEmails(!marketingEmails)}
                        className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
                          marketingEmails ? "bg-[#682793]" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                            marketingEmails
                              ? "translate-x-5"
                              : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="p-6 bg-gray-50 border-t border-gray-100">
                    <button
                      onClick={handleSave}
                      className="px-6 py-2 bg-linear-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Save Preferences
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Appearance Settings */}
              {activeTab === "appearance" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Appearance
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Customize how Courtech looks for you
                    </p>
                  </div>

                  <div className="p-6 space-y-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Theme
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                      <button
                        onClick={() => setTheme("light")}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                          theme === "light"
                            ? "border-[#682793] bg-purple-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <Sun className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
                        <p className="text-sm font-medium">Light</p>
                      </button>
                      <button
                        onClick={() => setTheme("dark")}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                          theme === "dark"
                            ? "border-[#682793] bg-purple-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <Moon className="w-6 h-6 mx-auto mb-2 text-gray-700" />
                        <p className="text-sm font-medium">Dark</p>
                      </button>
                      <button
                        onClick={() => setTheme("system")}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                          theme === "system"
                            ? "border-[#682793] bg-purple-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <Monitor className="w-6 h-6 mx-auto mb-2 text-gray-500" />
                        <p className="text-sm font-medium">System</p>
                      </button>
                    </div>
                  </div>

                  <div className="p-6 bg-gray-50 border-t border-gray-100">
                    <button
                      onClick={handleSave}
                      className="px-6 py-2 bg-linear-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Save Preferences
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Privacy Settings */}
              {activeTab === "privacy" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Privacy & Data
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Control your privacy and data settings
                    </p>
                  </div>

                  <div className="divide-y divide-gray-100">
                    <div className="p-6 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">
                          Profile Visibility
                        </p>
                        <p className="text-sm text-gray-500">
                          Who can see your profile
                        </p>
                      </div>
                      <select className="px-3 py-2 border border-gray-200 rounded-lg">
                        <option>Everyone</option>
                        <option>Only Members</option>
                        <option>Only Followers</option>
                      </select>
                    </div>

                    <div className="p-6 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">
                          Show Online Status
                        </p>
                        <p className="text-sm text-gray-500">
                          Let others see when you&apos;re online
                        </p>
                      </div>
                      <button className="relative w-11 h-6 rounded-full bg-[#682793] transition-colors duration-300">
                        <span className="absolute top-0.5 right-0.5 w-5 h-5 bg-white rounded-full" />
                      </button>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Download className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900">
                            Download Your Data
                          </p>
                          <p className="text-sm text-gray-500">
                            Get a copy of all your data
                          </p>
                        </div>
                      </div>
                      <button className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                        Request Data Export
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Language Settings */}
              {activeTab === "language" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Language & Region
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Set your language and regional preferences
                    </p>
                  </div>

                  <div className="p-6 space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Language
                      </label>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793]"
                      >
                        {languages.map((lang) => (
                          <option key={lang} value={lang}>
                            {lang}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Timezone
                      </label>
                      <select
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#682793] focus:ring-1 focus:ring-[#682793]"
                      >
                        {timezones.map((tz) => (
                          <option key={tz} value={tz}>
                            {tz}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="p-6 bg-gray-50 border-t border-gray-100">
                    <button
                      onClick={handleSave}
                      className="px-6 py-2 bg-linear-to-r from-[#682793] to-[#9b4dca] text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Save Preferences
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Delete Account Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-red-500" />
              <h2 className="text-xl font-bold text-gray-900">
                Delete Account
              </h2>
            </div>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete your account? This action cannot
              be undone and all your data will be permanently lost.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
