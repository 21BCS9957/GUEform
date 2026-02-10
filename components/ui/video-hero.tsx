"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Film,
  Video,
  Scissors,
  Play,
  Download,
  Upload,
  Sparkles,
  Zap,
} from "lucide-react";

interface FloatingIcon {
  icon: React.ReactNode;
  label: string;
  position: { x: string; y: string };
}

interface VideoHeroProps {
  logo?: string;
  title: string;
  highlightedText?: string;
  subtitle: string;
  className?: string;
  onSubmit?: (formData: FormData) => void;
}

interface FormData {
  name: string;
  email: string;
  employmentType: string;
  referenceVideo: string;
  budget: string;
  companyWebsite: string;
  hiringTimeline: string;
  commitmentFee: boolean;
  bookSession: boolean;
}

export function VideoHero({
  logo = "Video Pro",
  title,
  highlightedText = "That Captivate",
  subtitle,
  className,
  onSubmit,
}: VideoHeroProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    employmentType: "",
    referenceVideo: "",
    budget: "",
    companyWebsite: "",
    hiringTimeline: "",
    commitmentFee: false,
    bookSession: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const floatingIcons: FloatingIcon[] = [
    {
      icon: <Film className="w-8 h-8 text-orange-400" />,
      label: "Film",
      position: { x: "10%", y: "20%" },
    },
    {
      icon: <Video className="w-8 h-8 text-orange-400" />,
      label: "Video",
      position: { x: "15%", y: "60%" },
    },
    {
      icon: <Scissors className="w-8 h-8 text-orange-400" />,
      label: "Edit",
      position: { x: "80%", y: "25%" },
    },
    {
      icon: <Play className="w-8 h-8 text-orange-400" />,
      label: "Play",
      position: { x: "75%", y: "65%" },
    },
    {
      icon: <Download className="w-8 h-8 text-orange-400" />,
      label: "Export",
      position: { x: "12%", y: "40%" },
    },
    {
      icon: <Upload className="w-8 h-8 text-orange-400" />,
      label: "Upload",
      position: { x: "85%", y: "45%" },
    },
    {
      icon: <Sparkles className="w-8 h-8 text-orange-400" />,
      label: "Effects",
      position: { x: "8%", y: "75%" },
    },
    {
      icon: <Zap className="w-8 h-8 text-orange-400" />,
      label: "Fast",
      position: { x: "88%", y: "70%" },
    },
  ];

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.employmentType) {
      newErrors.employmentType = "Please select an employment type";
    }

    if (!formData.referenceVideo.trim()) {
      newErrors.referenceVideo = "Reference video URL is required";
    }

    if (!formData.budget.trim()) {
      newErrors.budget = "Budget is required";
    }

    if (!formData.companyWebsite.trim()) {
      newErrors.companyWebsite = "Company website/socials is required";
    }

    if (!formData.hiringTimeline) {
      newErrors.hiringTimeline = "Please select a hiring timeline";
    }

    if (!formData.commitmentFee && !formData.bookSession) {
      newErrors.commitmentFee = "Please select at least one option";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit?.(formData);
      // Reset form
      setFormData({
        name: "",
        email: "",
        employmentType: "",
        referenceVideo: "",
        budget: "",
        companyWebsite: "",
        hiringTimeline: "",
        commitmentFee: false,
        bookSession: false,
      });
      setErrors({});
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData((prev) => ({ 
      ...prev, 
      [name]: type === "checkbox" ? checked : value 
    }));
    
    // Clear error for this field
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section
      className={`relative w-full min-h-screen flex flex-col overflow-hidden ${className || ""}`}
      style={{
        background:
          "linear-gradient(180deg, #0A0500 0%, #1A0F00 50%, #2A1500 100%)",
      }}
      role="banner"
      aria-label="Hero section"
    >
      {/* Radial Glow Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute"
          style={{
            width: "1200px",
            height: "1200px",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(255, 153, 0, 0.3) 0%, rgba(255, 153, 0, 0) 70%)",
            filter: "blur(100px)",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Floating Video Icons */}
        {floatingIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute hidden lg:flex flex-col items-center gap-2"
            style={{
              left: item.position.x,
              top: item.position.y,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -20, 0],
            }}
            transition={{
              opacity: { duration: 0.6, delay: 0.3 + index * 0.1 },
              scale: { duration: 0.6, delay: 0.3 + index * 0.1 },
              y: {
                duration: 3 + index * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: "rgba(255, 153, 0, 0.1)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 153, 0, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 40px rgba(255, 153, 0, 0.4)",
              }}
            >
              {item.icon}
            </div>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                color: "#FFFFFF",
                textTransform: "uppercase",
              }}
            >
              {item.label}
            </span>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center text-center max-w-6xl w-full"
          style={{ gap: "32px" }}
        >
          {/* Logo Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "12px",
              fontWeight: 400,
              color: "rgba(255, 255, 255, 0.6)",
              letterSpacing: "0.1em",
            }}
          >
            {logo}
          </motion.div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 500,
              fontSize: "clamp(32px, 5vw, 64px)",
              lineHeight: "1.2",
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
            }}
          >
            {title}
            <br />
            <span
              style={{
                background:
                  "linear-gradient(90deg, #FF9900 0%, #FFB84D 50%, #FF9900 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontWeight: 600,
              }}
            >
              {highlightedText}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              fontSize: "clamp(14px, 2vw, 16px)",
              lineHeight: "1.6",
              color: "rgba(255, 255, 255, 0.7)",
              maxWidth: "500px",
            }}
          >
            {subtitle}
          </p>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-full max-w-md mt-8"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
              }}
            >
              <div className="space-y-5">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                  )}
                </div>

                {/* Employment Type */}
                <div>
                  <label
                    htmlFor="employmentType"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    Employment Type
                  </label>
                  <select
                    id="employmentType"
                    name="employmentType"
                    value={formData.employmentType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
                  >
                    <option value="" className="bg-gray-900">
                      Select employment type
                    </option>
                    <option value="full-time" className="bg-gray-900">
                      Full-time
                    </option>
                    <option value="part-time" className="bg-gray-900">
                      Part-time
                    </option>
                    <option value="contract" className="bg-gray-900">
                      Contract
                    </option>
                  </select>
                  {errors.employmentType && (
                    <p className="mt-1 text-sm text-red-400">
                      {errors.employmentType}
                    </p>
                  )}
                </div>

                {/* Reference Video */}
                <div>
                  <label
                    htmlFor="referenceVideo"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    Reference Video
                  </label>
                  <input
                    type="url"
                    id="referenceVideo"
                    name="referenceVideo"
                    value={formData.referenceVideo}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
                    placeholder="https://youtube.com/..."
                  />
                  {errors.referenceVideo && (
                    <p className="mt-1 text-sm text-red-400">
                      {errors.referenceVideo}
                    </p>
                  )}
                </div>

                {/* Budget */}
                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    Budget
                    <span className="block text-xs text-white/50 font-normal mt-1">
                      Your monthly salary budget (excluding our one-time fee)
                    </span>
                  </label>
                  <input
                    type="text"
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
                    placeholder="e.g., $3000/month"
                  />
                  {errors.budget && (
                    <p className="mt-1 text-sm text-red-400">{errors.budget}</p>
                  )}
                </div>

                {/* Company Website/Socials */}
                <div>
                  <label
                    htmlFor="companyWebsite"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    Company Website/Socials
                  </label>
                  <input
                    type="text"
                    id="companyWebsite"
                    name="companyWebsite"
                    value={formData.companyWebsite}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
                    placeholder="https://yourcompany.com"
                  />
                  {errors.companyWebsite && (
                    <p className="mt-1 text-sm text-red-400">
                      {errors.companyWebsite}
                    </p>
                  )}
                </div>

                {/* Hiring Timeline */}
                <div>
                  <label
                    htmlFor="hiringTimeline"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    How soon do you want to hire the editor?
                  </label>
                  <select
                    id="hiringTimeline"
                    name="hiringTimeline"
                    value={formData.hiringTimeline}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
                  >
                    <option value="" className="bg-gray-900">
                      Select timeline
                    </option>
                    <option value="immediately" className="bg-gray-900">
                      Immediately (within 1 week)
                    </option>
                    <option value="1-2-weeks" className="bg-gray-900">
                      1-2 weeks
                    </option>
                    <option value="2-4-weeks" className="bg-gray-900">
                      2-4 weeks
                    </option>
                    <option value="1-month+" className="bg-gray-900">
                      1 month or more
                    </option>
                  </select>
                  {errors.hiringTimeline && (
                    <p className="mt-1 text-sm text-red-400">
                      {errors.hiringTimeline}
                    </p>
                  )}
                </div>

                {/* Payment/Booking Options - Radio Buttons */}
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-3">
                    Next Steps
                  </label>
                  
                  <div className="space-y-3">
                    {/* Ready to Pay Option */}
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentOption"
                        value="commitmentFee"
                        checked={formData.commitmentFee}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            commitmentFee: true,
                            bookSession: false,
                          }));
                          if (errors.commitmentFee) {
                            setErrors((prev) => ({ ...prev, commitmentFee: undefined }));
                          }
                        }}
                        className="mt-1 w-5 h-5 border-white/20 bg-white/5 text-orange-500 focus:ring-2 focus:ring-orange-500/50 cursor-pointer"
                      />
                      <span className="text-sm text-white/80">
                        I'm ready to pay the $100 upfront commitment fee (refundable) to begin sourcing immediately.
                      </span>
                    </label>

                    {/* Book Session Option */}
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentOption"
                        value="bookSession"
                        checked={formData.bookSession}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            commitmentFee: false,
                            bookSession: true,
                          }));
                          if (errors.commitmentFee) {
                            setErrors((prev) => ({ ...prev, commitmentFee: undefined }));
                          }
                        }}
                        className="mt-1 w-5 h-5 border-white/20 bg-white/5 text-orange-500 focus:ring-2 focus:ring-orange-500/50 cursor-pointer"
                      />
                      <span className="text-sm text-white/80">
                        I'd like to book a consultation session before making payment.
                      </span>
                    </label>
                  </div>
                  
                  {errors.commitmentFee && (
                    <p className="mt-2 text-sm text-red-400">
                      {errors.commitmentFee}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-3 rounded-lg transition-all"
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "15px",
                    fontWeight: 500,
                    color: "#FFFFFF",
                    boxShadow: "0 4px 20px rgba(255, 153, 0, 0.2)",
                  }}
                >
                  Start Hiring Process
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
