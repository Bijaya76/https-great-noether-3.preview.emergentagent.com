import { motion } from 'framer-motion';
import { ChevronDown, Shield, Clock, BadgeCheck } from 'lucide-react';

const AFFILIATE_LINK = "https://mwebaxo.com/11946/25459/7/BIJAYAKUMARBARIK";

// Product images
const PRODUCT_IMAGE = "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/d0v07xvr_s15prd.png";
const ROMAN_MODERN_IMAGE = "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/pt406os2_sec10.png";

export const HeroSection = () => {
  const scrollToOffer = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center noise-bg overflow-hidden">
      {/* Background with dark overlay */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/95 to-[#050505]/70" />
      
      {/* Radial glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-[#1E3A8A] rounded-full opacity-10 blur-[100px]" />

      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center lg:text-left lg:mx-0">
          {/* Breaking News Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#EF4444]/20 border border-[#EF4444]/50 px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-[#EF4444] rounded-full animate-pulse" />
            <span className="text-[#EF4444] text-sm font-semibold uppercase tracking-wider">
              Shocking Archaeological Discovery
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-wide leading-tight mb-8"
          >
            <span className="text-[#F59E0B]">Why Ancient Roman</span>
            <br />
            <span className="text-[#F59E0B]">Soldiers Had</span>{' '}
            <span className="text-gold-gradient">Legendary</span>
            <br />
            <span className="text-gold-gradient">Sexual Prowess</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
          >
            ...And How You Can <span className="text-[#F59E0B] font-semibold">Repair Your Natural Hydraulic Power</span> In 60 Days
          </motion.p>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10"
          >
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Shield className="w-4 h-4 text-[#D4AF37]" />
              <span>60-Day Guarantee</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span>Free US Shipping</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <BadgeCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Clinically Researched</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
          >
            <a
              href={AFFILIATE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-cta-primary"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold uppercase tracking-wide text-lg transition-all duration-300 animate-pulse-gold"
            >
              Rush My Order Now
            </a>
            <button
              onClick={scrollToOffer}
              data-testid="hero-cta-secondary"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-bold uppercase tracking-wide text-lg transition-all duration-300"
            >
              See Special Pricing
            </button>
          </motion.div>
        </div>

        {/* Product Image - Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:block absolute right-8 xl:right-20 top-1/2 -translate-y-1/2"
        >
          <img 
            src={PRODUCT_IMAGE} 
            alt="AlphaFuel Pro Bottles" 
            className="w-[400px] xl:w-[500px] h-auto drop-shadow-2xl animate-float"
          />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500"
      >
        <ChevronDown className="w-8 h-8 animate-bounce" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
