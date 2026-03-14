import { motion } from 'framer-motion';
import { Check, Shield, Truck, Clock, Star } from 'lucide-react';

const AFFILIATE_LINK = "https://mwebaxo.com/11946/25459/7/BIJAYAKUMARBARIK";
const PRODUCT_IMAGE = "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/d0v07xvr_s15prd.png";

export const PricingSection = () => {
  const packages = [
    {
      bottles: 2,
      supply: "60 Day Supply",
      title: "Try AlphaFuel Pro Risk-Free",
      pricePerBottle: 79,
      totalPrice: 158,
      savings: null,
      shipping: "Small Shipping Fee",
      freeShipping: false,
      popular: false
    },
    {
      bottles: 4,
      supply: "120 Day Supply",
      title: "Pressure Valve Optimization System",
      pricePerBottle: 69,
      totalPrice: 276,
      originalTotal: 316,
      savings: 40,
      shipping: "FREE U.S. shipping",
      freeShipping: true,
      popular: false
    },
    {
      bottles: 6,
      supply: "180 Day Supply",
      title: "Complete Hydraulic System Repair",
      pricePerBottle: 49,
      totalPrice: 294,
      originalTotal: 414,
      savings: 120,
      shipping: "FREE U.S. shipping",
      freeShipping: true,
      popular: true
    }
  ];

  const bonuses = [
    {
      number: "1",
      title: "The Complete Guide to Male Sexual Optimization",
      value: "$97 Value",
      description: "47-page guide revealing advanced techniques for maximizing your sexual performance"
    },
    {
      number: "2",
      title: "The Testosterone Transformation Protocol",
      value: "$127 Value",
      description: "Step-by-step system for naturally optimizing your hormone levels"
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-[#050505] noise-bg relative" id="pricing">
      {/* Background glows */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-[#D4AF37] rounded-full opacity-5 blur-[150px]" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#1E3A8A] rounded-full opacity-5 blur-[150px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#D4AF37] text-sm font-bold uppercase tracking-widest mb-4">
            Special Limited Offer
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6">
            <span className="text-white">Secure Your</span>{' '}
            <span className="text-gold-gradient">Supply Now</span>
          </h2>
          
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="my-8"
          >
            <img 
              src={PRODUCT_IMAGE} 
              alt="AlphaFuel Pro Product Bottles" 
              className="w-full max-w-lg mx-auto"
            />
          </motion.div>
          
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            For less than most men spend on a single month of prescription ED drugs, you can finally repair your natural hydraulic flow pathway.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-[#121212] p-6 md:p-8 transition-all duration-300 ${
                pkg.popular 
                  ? 'border-2 border-[#D4AF37] scale-105 md:scale-110 z-10 shadow-2xl shadow-[#D4AF37]/20' 
                  : 'border border-[#27272A] hover:border-[#D4AF37]/50'
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider px-4 py-2 flex items-center gap-2">
                  <Star className="w-4 h-4 fill-current" />
                  Best Value
                </div>
              )}

              {/* Package Info */}
              <div className="text-center mb-6">
                <p className="text-[#D4AF37] text-sm font-bold uppercase tracking-wider mb-2">
                  {pkg.bottles} BOTTLES
                </p>
                <p className="text-gray-400 text-sm mb-4">{pkg.supply}</p>
                <h3 className="font-heading text-xl font-bold uppercase text-white mb-4">
                  {pkg.title}
                </h3>
              </div>

              {/* Price */}
              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-[#D4AF37] text-5xl md:text-6xl font-black">
                    ${pkg.pricePerBottle}
                  </span>
                  <span className="text-gray-500 text-lg">Per Bottle</span>
                </div>
                {pkg.originalTotal && (
                  <p className="text-gray-500 line-through text-lg">
                    ${pkg.originalTotal}
                  </p>
                )}
                <p className="text-white text-xl font-semibold">
                  Total: ${pkg.totalPrice}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-300 text-sm">
                  <Check className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                  <span>60 Day Money-Back Guarantee</span>
                </li>
                <li className="flex items-center gap-3 text-gray-300 text-sm">
                  <Check className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                  <span>2 Free Bonuses ($224 value)</span>
                </li>
                <li className="flex items-center gap-3 text-gray-300 text-sm">
                  {pkg.freeShipping ? (
                    <Truck className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                  ) : (
                    <Truck className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  )}
                  <span className={pkg.freeShipping ? 'text-[#10B981] font-semibold' : ''}>
                    {pkg.shipping}
                  </span>
                </li>
                {pkg.savings && (
                  <li className="flex items-center gap-3 text-[#F59E0B] text-sm font-semibold">
                    <Check className="w-5 h-5 flex-shrink-0" />
                    <span>You Save: ${pkg.savings}</span>
                  </li>
                )}
              </ul>

              {/* CTA Button */}
              <a
                href={AFFILIATE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`pricing-cta-${pkg.bottles}`}
                className={`block w-full py-4 text-center font-bold uppercase tracking-wide text-lg transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-[#F59E0B] hover:bg-[#D97706] text-black animate-pulse-gold'
                    : 'bg-[#1E3A8A] hover:bg-[#1E40AF] text-white'
                }`}
              >
                Add To Cart
              </a>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-6 md:gap-10 mb-16"
        >
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Shield className="w-5 h-5 text-[#10B981]" />
            <span>Secure Checkout</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Clock className="w-5 h-5 text-[#D4AF37]" />
            <span>60-Day Guarantee</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Truck className="w-5 h-5 text-[#60A5FA]" />
            <span>FREE US Shipping on Multi-Bottle</span>
          </div>
        </motion.div>

        {/* Bonuses */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="font-heading text-2xl md:text-3xl font-bold uppercase text-center text-white mb-8">
            Exclusive <span className="text-gold-gradient">FREE Bonuses</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bonuses.map((bonus, index) => (
              <div key={index} className="bg-[#121212] border border-[#D4AF37]/30 p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4AF37] text-black flex items-center justify-center font-black text-xl flex-shrink-0">
                    #{bonus.number}
                  </div>
                  <div>
                    <p className="text-[#10B981] text-xs font-bold uppercase tracking-wider mb-1">
                      FREE BONUS • {bonus.value}
                    </p>
                    <h4 className="text-white font-semibold mb-2">{bonus.title}</h4>
                    <p className="text-gray-400 text-sm">{bonus.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 mt-6">
            Total Bonus Value: <span className="text-[#D4AF37] font-bold">$224</span> — Yours FREE Today
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
