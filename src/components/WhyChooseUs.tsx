"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, MousePointer2, Accessibility, Globe, Cpu, 
  Sparkles, Zap, Monitor, CheckCircle, Lock, Shield, Eye,
  ArrowRight, TrendingUp, Layers, Bolt, Fingerprint
} from 'lucide-react';

// --- 6 Features with Custom Illustrations ---
const features = [
  {
    id: 1,
    title: 'Real-time AI',
    description: 'Powered by lightning-fast ML models that process your inputs instantly with zero noticeable lag.',
    highlight: 'Zero Lag',
    renderIllustration: () => <IllustrationAI />,
  },
  {
    id: 2,
    title: 'Easy to use',
    description: 'Intuitive, clutter-free interface – just open the app and start working immediately.',
    highlight: 'Zero Learning Curve',
    renderIllustration: () => <IllustrationEasy />,
  },
  {
    id: 3,
    title: 'Accessible design',
    description: 'Built with strict WCAG standards to ensure everyone, regardless of ability, can use it.',
    highlight: 'WCAG 2.1 AA',
    renderIllustration: () => <IllustrationAccessibility />,
  },
  {
    id: 4,
    title: 'Works in browser',
    description: 'No downloads or installs required – runs flawlessly in any modern web browser.',
    highlight: '100% Cloud',
    renderIllustration: () => <IllustrationBrowser />,
  },
  {
    id: 5,
    title: 'No special hardware',
    description: 'Lightweight and optimized to work on any device, from budget phones to high-end desktops.',
    highlight: 'Ultra Lightweight',
    renderIllustration: () => <IllustrationHardware />,
  },
  // --- ADDED 6TH FEATURE ---
  {
    id: 6,
    title: 'Privacy First',
    description: 'Your data stays yours – we never track, sell, or share your personal information.',
    highlight: 'End-to-End Encrypted',
    renderIllustration: () => <IllustrationPrivacy />,
  }
];

// --- Custom Illustrations (Diagrams) ---

// 1. Real-time AI (Neural Network Diagram)
const IllustrationAI = () => (
  <div className="relative w-full h-48 bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-2xl flex items-center justify-center border-2 border-indigo-100 shadow-lg overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '16px 16px'}} />
    
    {/* Animated Glows */}
    <div className="absolute w-24 h-24 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
    <div className="absolute w-20 h-20 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '0.5s'}} />
    
    {/* Central Node */}
    <div className="relative z-10 w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/30 transform rotate-3">
      <Brain size={36} className="text-white" />
    </div>
    
    {/* Connection Lines with Animated Dots */}
    <div className="absolute w-28 h-px bg-gradient-to-r from-transparent via-indigo-300 to-transparent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45">
      <div className="absolute w-2 h-2 bg-indigo-500 rounded-full -top-1 left-1/2 animate-ping" />
    </div>
    <div className="absolute w-28 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45">
      <div className="absolute w-2 h-2 bg-purple-500 rounded-full -top-1 left-1/2 animate-ping" style={{animationDelay: '0.2s'}} />
    </div>
    <div className="absolute w-28 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="absolute w-2 h-2 bg-blue-500 rounded-full -top-1 left-1/2 animate-ping" style={{animationDelay: '0.4s'}} />
    </div>
    
    {/* Outer Nodes */}
    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white p-2 rounded-xl border-2 border-indigo-200 shadow-md">
      <Sparkles size={18} className="text-indigo-600" />
    </div>
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white p-2 rounded-xl border-2 border-purple-200 shadow-md">
      <Zap size={18} className="text-purple-600" />
    </div>
    <div className="absolute top-1/2 left-4 -translate-y-1/2 bg-white p-2 rounded-xl border-2 border-blue-200 shadow-md">
      <Globe size={18} className="text-blue-600" />
    </div>
    <div className="absolute top-1/2 right-4 -translate-y-1/2 bg-white p-2 rounded-xl border-2 border-green-200 shadow-md">
      <CheckCircle size={18} className="text-green-600" />
    </div>
    
    {/* Data Flow Indicator */}
    <div className="absolute top-4 right-4 bg-indigo-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
      LIVE
    </div>
  </div>
);

// 2. Easy to use (Hand clicking button)
const IllustrationEasy = () => (
  <div className="relative w-full h-48 bg-gradient-to-br from-emerald-50 via-white to-blue-50 rounded-2xl flex items-center justify-center border-2 border-emerald-100 shadow-lg overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '20px 20px'}} />
    
    {/* Click Ripple Effects */}
    <div className="absolute w-32 h-32 rounded-full border-2 border-emerald-300/30 animate-ping" style={{animationDuration: '2s'}} />
    <div className="absolute w-24 h-24 rounded-full border-2 border-emerald-400/40 animate-ping" style={{animationDuration: '2s', animationDelay: '0.5s'}} />
    <div className="absolute w-16 h-16 rounded-full border-2 border-emerald-500/50 animate-ping" style={{animationDuration: '2s', animationDelay: '1s'}} />
    
    {/* Central Button */}
    <div className="relative z-10 bg-gradient-to-br from-emerald-500 to-blue-600 p-4 rounded-2xl shadow-xl shadow-emerald-500/30 transform hover:scale-110 transition-transform">
      <MousePointer2 size={32} className="text-white" />
    </div>
    
    {/* Floating Labels */}
    <div className="absolute top-8 left-8 bg-white px-3 py-1.5 rounded-full shadow-md border border-emerald-200 text-xs font-semibold text-emerald-700">
      1-Click Setup
    </div>
    <div className="absolute bottom-8 right-8 bg-white px-3 py-1.5 rounded-full shadow-md border border-blue-200 text-xs font-semibold text-blue-700">
      No Tutorial
    </div>
    
    {/* Success Indicator */}
    <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
      <CheckCircle size={10} /> INSTANT
    </div>
  </div>
);

// 3. Accessible design
const IllustrationAccessibility = () => (
  <div className="relative w-full h-48 bg-gradient-to-br from-violet-50 via-white to-pink-50 rounded-2xl flex items-center justify-center border-2 border-violet-100 shadow-lg overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#8b5cf6 1px, transparent 1px)', backgroundSize: '16px 16px'}} />
    
    {/* Pulsing Rings */}
    <div className="absolute w-36 h-36 rounded-full border-2 border-violet-200/40 animate-pulse" />
    <div className="absolute w-28 h-28 rounded-full border-2 border-violet-300/60 animate-pulse" style={{animationDelay: '0.3s'}} />
    <div className="absolute w-20 h-20 rounded-full border-2 border-violet-400/80 animate-pulse" style={{animationDelay: '0.6s'}} />
    
    {/* Central Icon */}
    <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-violet-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl shadow-violet-500/30 transform -rotate-3">
      <Accessibility size={32} className="text-white" />
    </div>
    
    {/* Feature Badges */}
    <div className="absolute top-6 right-6 bg-violet-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
      A11Y
    </div>
    <div className="absolute bottom-6 left-6 bg-white px-3 py-1.5 rounded-full shadow-md border border-violet-200 text-xs font-semibold text-violet-700">
      Screen Reader
    </div>
    <div className="absolute top-6 left-6 bg-white px-3 py-1.5 rounded-full shadow-md border border-pink-200 text-xs font-semibold text-pink-700">
      Keyboard Nav
    </div>
  </div>
);

// 4. Works in browser (Mockup Window)
const IllustrationBrowser = () => (
  <div className="w-full h-48 bg-gradient-to-br from-blue-50 via-white to-cyan-50 rounded-2xl border-2 border-blue-100 shadow-lg overflow-hidden flex flex-col">
    {/* Window Controls */}
    <div className="bg-gradient-to-r from-gray-100 to-gray-50 p-2 border-b border-gray-200 flex items-center gap-2">
      <div className="flex gap-1">
        <div className="w-3 h-3 rounded-full bg-red-500 shadow-md" />
        <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-md" />
        <div className="w-3 h-3 rounded-full bg-green-500 shadow-md" />
      </div>
      <div className="flex-1 h-5 bg-white rounded-lg flex items-center px-3 border border-gray-200 shadow-inner">
        <Globe size={10} className="text-blue-500 mr-2" />
        <span className="text-[10px] text-gray-500 font-mono">https://myapp.com</span>
      </div>
    </div>
    
    {/* Browser Content */}
    <div className="flex-1 p-4 flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-white to-blue-50/50">
      {/* Mock Content Lines */}
      <div className="w-3/4 h-2.5 bg-gradient-to-r from-blue-100 to-blue-200 rounded-full" />
      <div className="w-1/2 h-2.5 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full" />
      <div className="w-2/3 h-2.5 bg-gradient-to-r from-cyan-100 to-cyan-200 rounded-full" />
      
      {/* Central Icon */}
      <div className="mt-2 bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl shadow-lg shadow-blue-500/30">
        <Monitor size={24} className="text-white" />
      </div>
      
      {/* Status Badge */}
      <div className="absolute top-16 right-4 bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
        ONLINE
      </div>
    </div>
  </div>
);

// 5. No special hardware (Device + Lightweight icon)
const IllustrationHardware = () => (
  <div className="relative w-full h-48 bg-gradient-to-br from-amber-50 via-white to-orange-50 rounded-2xl flex items-center justify-center border-2 border-amber-100 shadow-lg overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#f59e0b 1px, transparent 1px)', backgroundSize: '16px 16px'}} />
    
    {/* Device Mockup */}
    <div className="relative z-10 flex gap-6 items-center">
      {/* Phone */}
      <div className="w-14 h-20 border-2 border-gray-300 rounded-xl flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 shadow-lg transform -rotate-6">
        <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
      </div>
      
      {/* Central Icon */}
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-xl shadow-amber-500/30 mb-2">
          <Cpu size={32} className="text-white" />
        </div>
        <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-md border border-amber-200">
          <Zap size={12} className="text-amber-500" />
          <span className="text-xs font-bold text-amber-700">Ultra Light</span>
        </div>
      </div>
      
      {/* Desktop */}
      <div className="w-20 h-14 border-2 border-gray-300 rounded-lg flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 shadow-lg transform rotate-6">
        <Monitor size={16} className="text-gray-400" />
      </div>
    </div>
    
    {/* Performance Badge */}
    <div className="absolute bottom-4 right-4 bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
      <span className="flex items-center gap-1"><TrendingUp size={10} /> FAST</span>
    </div>
  </div>
);

// --- ADDED 6TH ILLUSTRATION ---
// 6. Privacy First (Security Network Diagram)
const IllustrationPrivacy = () => (
  <div className="relative w-full h-48 bg-gradient-to-br from-purple-50 via-white to-pink-50 rounded-2xl flex items-center justify-center border-2 border-purple-100 shadow-lg overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#a855f7 1px, transparent 1px)', backgroundSize: '16px 16px'}} />
    
    {/* Animated Glows */}
    <div className="absolute w-24 h-24 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
    <div className="absolute w-20 h-20 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '0.5s'}} />
    
    {/* Central Node */}
    <div className="relative z-10 w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/30 transform -rotate-3">
      <Lock size={36} className="text-white" />
    </div>
    
    {/* Connection Lines with Animated Dots */}
    <div className="absolute w-28 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45">
      <div className="absolute w-2 h-2 bg-purple-500 rounded-full -top-1 left-1/2 animate-ping" />
    </div>
    <div className="absolute w-28 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45">
      <div className="absolute w-2 h-2 bg-pink-500 rounded-full -top-1 left-1/2 animate-ping" style={{animationDelay: '0.2s'}} />
    </div>
    <div className="absolute w-28 h-px bg-gradient-to-r from-transparent via-indigo-300 to-transparent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="absolute w-2 h-2 bg-indigo-500 rounded-full -top-1 left-1/2 animate-ping" style={{animationDelay: '0.4s'}} />
    </div>
    
    {/* Outer Nodes */}
    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white p-2 rounded-xl border-2 border-purple-200 shadow-md">
      <Shield size={18} className="text-purple-600" />
    </div>
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white p-2 rounded-xl border-2 border-pink-200 shadow-md">
      <Fingerprint size={18} className="text-pink-600" />
    </div>
    <div className="absolute top-1/2 left-4 -translate-y-1/2 bg-white p-2 rounded-xl border-2 border-indigo-200 shadow-md">
      <Eye size={18} className="text-indigo-600" />
    </div>
    <div className="absolute top-1/2 right-4 -translate-y-1/2 bg-white p-2 rounded-xl border-2 border-green-200 shadow-md">
      <CheckCircle size={18} className="text-green-600" />
    </div>
    
    {/* Security Badge */}
    <div className="absolute top-4 right-4 bg-purple-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
      ENCRYPTED
    </div>
  </div>
);

// --- Main Component ---

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 20 }
  }
};

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-indigo-100"
          >
            <Sparkles size={16} />
            <span>Why Choose Us</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-6"
          >
            Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Performance</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            We combine cutting‑edge technology with thoughtful design to create an experience that works for everyone, everywhere.
          </motion.p>
        </div>

        {/* Grid (3-2-3 layout, perfectly symmetrical) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={cardVariants}
              // Continuous gentle floating animation
              animate={{ y: [0, -8, 0] }}
              transition={{ 
                duration: 5 + feature.id, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: feature.id * 0.2 
              }}
              // Hover lift with polished shadow
              whileHover={{ 
                y: -15, 
                transition: { duration: 0.3 },
                boxShadow: "0 30px 60px -15px rgba(0,0,0,0.15)"
              }}
              className="group bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-md hover:shadow-2xl hover:border-indigo-200 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Highlight Badge */}
              <div className="absolute top-4 right-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {feature.highlight}
              </div>
              
              {/* Illustration - scales up slightly on hover */}
              <div className="w-full mb-6 group-hover:scale-105 transition-transform duration-500">
                {feature.renderIllustration()}
              </div>
              
              {/* Title & Description */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 text-center"
        >
        </motion.div>
      </div>
    </section>
  );
}
