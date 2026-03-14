import { motion } from 'framer-motion';
import { Check, Award, Shield, FlaskConical } from 'lucide-react';

const PRODUCT_IMAGE = "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/d0v07xvr_s15prd.png";

export const ProductShowcase = () => {
  const features = [
    "7 Clinically-Proven Natural Ingredients",
    "118mg Per Serving - Optimal Dosage",
    "60 Capsules Per Bottle (30-Day Supply)",
    "Made in USA - FDA Registered Facility",
    "GMP Certified Manufacturing",
    "No Synthetic Hormones or Harmful Chemicals"
  ];

  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] noise-bg relative" id="product">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37] rounded-full opacity-5 blur-[150px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <img 
              src={PRODUCT_IMAGE} 
              alt="AlphaFuel Pro - Men's Vitality Formula" 
              className="w-full max-w-md lg:max-w-lg animate-float"
            />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#F59E0B] text-sm font-bold uppercase tracking-widest mb-4">
              Advanced Support Formula
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tight text-white mb-4">
              Alpha<span className="text-[#F59E0B]">Fuel</span> Pro
            </h2>
            <h3 className="font-heading text-xl md:text-2xl font-bold uppercase text-gray-400 mb-6">
              Men's Vitality*
            </h3>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              AlphaFuel Pro is the first and only natural formula designed to repair your body's ancient hydraulic flow pathway. Our advanced support formula helps support stamina, endurance, and sexual health in men.*
            </p>

            {/* Features List */}
            <ul className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-[#121212] border border-[#27272A] px-4 py-2">
                <FlaskConical className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-gray-400 text-sm">Lab Tested</span>
              </div>
              <div className="flex items-center gap-2 bg-[#121212] border border-[#27272A] px-4 py-2">
                <Shield className="w-5 h-5 text-[#10B981]" />
                <span className="text-gray-400 text-sm">GMP Certified</span>
              </div>
              <div className="flex items-center gap-2 bg-[#121212] border border-[#27272A] px-4 py-2">
                <Award className="w-5 h-5 text-[#F59E0B]" />
                <span className="text-gray-400 text-sm">Made in USA</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
