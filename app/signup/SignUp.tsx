"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  User,
  Computer,
  Check,
  AlertCircle,
} from "lucide-react";
import { signup } from "../../lib/supabase/actions";

function SignupPage() {
  const Logo = "/courtechLogo-noBg.png";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords don't match!");
      return;
    }
    if (!acceptTerms) {
      setError("Please accept the terms and conditions");
      return;
    }

    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const result = await signup(formData);

    if (result?.error) {
      setError(result.error);
      setIsLoading(false);
    }
    // Success: server action redirects automatically to /feed
  };

  const floatingPositions = [
    { left: "15%", top: "20%", size: "30px", delay: 0 },
    { left: "85%", top: "15%", size: "25px", delay: 1.5 },
    { left: "10%", top: "70%", size: "35px", delay: 2 },
    { left: "90%", top: "80%", size: "28px", delay: 3 },
    { left: "45%", top: "10%", size: "20px", delay: 2.5 },
    { left: "50%", top: "90%", size: "32px", delay: 1 },
  ];

  const passwordStrength = () => {
    if (password.length === 0) return 0;
    if (password.length < 6) return 1;
    if (password.length < 8) return 2;
    return 3;
  };

  const getPasswordStrengthText = () => {
    const strength = passwordStrength();
    if (strength === 0) return "";
    if (strength === 1) return "Weak";
    if (strength === 2) return "Medium";
    return "Strong";
  };

  const getPasswordStrengthColor = () => {
    const strength = passwordStrength();
    if (strength === 0) return "bg-gray-200";
    if (strength === 1) return "bg-red-500";
    if (strength === 2) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden bg-linear-to-br from-white via-purple-50/30 to-white">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#682793]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#9b4dca]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingPositions.map((pos, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
              x: [0, 20, -20, 0],
              y: [0, -20, 20, 0],
            }}
            transition={{
              duration: 8,
              delay: pos.delay,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute text-[#682793]/5"
            style={{
              left: pos.left,
              top: pos.top,
              fontSize: pos.size,
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        <div className="absolute inset-0 bg-linear-to-r from-[#682793] to-[#9b4dca] rounded-2xl blur-xl opacity-20"></div>

        <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-2xl p-8 md:p-10">
          {/* Logo Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-linear-to-r from-[#682793] to-[#9b4dca] rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="relative w-20 h-20 rounded-2xl bg-white flex items-center justify-center shadow-lg overflow-hidden p-2">
                <Image
                  src={Logo}
                  alt="Courtech Logo"
                  width={50}
                  height={50}
                  className="object-contain"
                />
              </div>
            </div>

            <h1 className="mt-5 text-3xl font-bold bg-linear-to-r from-[#682793] to-[#9b4dca] bg-clip-text text-transparent">
              Create an account
            </h1>

            <p className="mt-2 text-sm text-gray-500 text-center">
              Join the Courtech community and start building today.
            </p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {/* Error display */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4" />
                {error}
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-2"
            >
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <User className="w-4 h-4 text-[#682793]" />
                Full Name
              </label>
              <Input
                type="text"
                name="name"
                placeholder="Med Amir Ncr"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-gray-200 focus:border-[#682793] focus:ring-[#682793] transition-all duration-300"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="space-y-2"
            >
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#682793]" />
                Email Address
              </label>
              <Input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-gray-200 focus:border-[#682793] focus:ring-[#682793] transition-all duration-300"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-2"
            >
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#682793]" />
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-gray-200 focus:border-[#682793] focus:ring-[#682793] transition-all duration-300 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#682793] transition-colors duration-200"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {password.length > 0 && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">
                    <div
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                    ></div>
                    <div
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${passwordStrength() >= 2 ? getPasswordStrengthColor() : "bg-gray-200"}`}
                    ></div>
                    <div
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${passwordStrength() >= 3 ? getPasswordStrengthColor() : "bg-gray-200"}`}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500">
                    Password strength:{" "}
                    <span className="font-medium">
                      {getPasswordStrengthText()}
                    </span>
                  </p>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="space-y-2"
            >
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#682793]" />
                Confirm Password
              </label>
              <div className="relative">
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="border-gray-200 focus:border-[#682793] focus:ring-[#682793] transition-all duration-300 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#682793] transition-colors duration-200"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {confirmPassword.length > 0 && password !== confirmPassword && (
                <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3 h-3" />
                  Passwords don&apos;t match
                </p>
              )}
              {confirmPassword.length > 0 &&
                password === confirmPassword &&
                password.length > 0 && (
                  <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
                    <Check className="w-3 h-3" />
                    Passwords match
                  </p>
                )}
            </motion.div>

            {/* Terms and Conditions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-2"
            >
              <input
                type="checkbox"
                id="terms"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="w-4 h-4 text-[#682793] border-gray-300 rounded focus:ring-[#682793]"
              />
              <label htmlFor="terms" className="text-xs text-gray-600">
                I agree to the{" "}
                <Link href="/terms" className="text-[#682793] hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-[#682793] hover:underline"
                >
                  Privacy Policy
                </Link>
              </label>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <Button
                type="submit"
                size={"lg"}
                disabled={isLoading}
                className="w-full bg-linear-to-r from-[#682793] to-[#9b4dca] hover:from-[#5a237e] hover:to-[#8a44b5] text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] group"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Creating account...</span>
                  </div>
                ) : (
                  <>
                    <span>Sign Up</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </Button>
            </motion.div>
          </form>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="my-6 flex items-center gap-3"
          >
            <div className="h-px bg-linear-to-r from-transparent via-gray-300 to-transparent flex-1" />
            <span className="text-xs text-gray-400">OR SIGN UP WITH</span>
            <div className="h-px bg-linear-to-r from-transparent via-gray-300 to-transparent flex-1" />
          </motion.div>

          {/* Google Sign Up Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <motion.button
              onClick={() => setIsGoogleLoading(true)}
              disabled={isGoogleLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-lg py-2.5 px-4 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            >
              {isGoogleLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-gray-300 border-t-[#682793] rounded-full animate-spin"></div>
                  <span className="text-sm font-medium">Connecting...</span>
                </div>
              ) : (
                <>
                  <Computer className="w-5 h-5 text-[#4285F4]" />
                  <span className="text-sm font-medium">
                    Continue with Google
                  </span>
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Sign in link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-6 text-center"
          >
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-[#682793] font-semibold hover:text-[#9b4dca] transition-colors duration-200 hover:underline inline-flex items-center gap-1 group"
              >
                Sign in
                <Sparkles className="w-3 h-3 group-hover:rotate-12 transition-transform duration-300" />
              </Link>
            </p>
          </motion.div>

          {/* Footer note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-6 pt-4 text-center"
          >
            <p className="text-xs text-gray-400">
              By signing up, you agree to our{" "}
              <Link
                href="/terms"
                className="hover:text-[#682793] transition-colors"
              >
                Terms
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="hover:text-[#682793] transition-colors"
              >
                Privacy Policy
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default SignupPage;
