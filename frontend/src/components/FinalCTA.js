import { motion } from 'framer-motion';
import { Globe, ShieldCheck, Truck, CreditCard } from 'lucide-react';

const AFFILIATE_LINK = "https://mwebaxo.com/11946/25459/7/BIJAYAKUMARBARIK";

export const FinalCTA = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-[#0A0A0A] to-[#050505] noise-bg relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37] rounded-full opacity-5 blur-[200px]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Header */}
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-6">
            <span className="text-white">Your Transformation</span>
            <br />
            <span className="text-gold-gradient">Starts Today</span>
          </h2>

          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            The Roman soldiers couldn't have imagined that 2,000 years later, their remains would reveal the secret to lifelong sexual vitality. 
            <span className="text-[#F59E0B] font-semibold"> Now you can reclaim that ancient power.</span>
          </p>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <div className="bg-[#121212] border border-[#27272A] p-4 text-center">
              <ShieldCheck className="w-8 h-8 text-[#10B981] mx-auto mb-2" />
              <p className="text-white text-sm font-semibold">60-Day Guarantee</p>
            </div>
            <div className="bg-[#121212] border border-[#27272A] p-4 text-center">
              <Truck className="w-8 h-8 text-[#60A5FA] mx-auto mb-2" />
              <p className="text-white text-sm font-semibold">Free US Shipping</p>
            </div>
            <div className="bg-[#121212] border border-[#27272A] p-4 text-center">
              <CreditCard className="w-8 h-8 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-white text-sm font-semibold">Secure Payment</p>
            </div>
            <div className="bg-[#121212] border border-[#27272A] p-4 text-center">
              <Globe className="w-8 h-8 text-[#F59E0B] mx-auto mb-2" />
              <p className="text-white text-sm font-semibold">Ships Worldwide</p>
            </div>
          </div>

          {/* Main CTA */}
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="final-cta-main"
            className="inline-flex items-center justify-center px-12 py-5 bg-[#F59E0B] hover:bg-[#D97706] text-black font-black uppercase tracking-wide text-xl md:text-2xl transition-all duration-300 animate-pulse-gold mb-6"
          >
            Secure My AlphaFuel Pro Supply Now
          </a>

          <p className="text-gray-500 text-sm mb-8">
            Before This Opportunity Disappears Forever
          </p>

          {/* PS Notes */}
          <div className="text-left bg-[#121212] border border-[#27272A] p-6 md:p-8 space-y-4">
            <p className="text-gray-300">
              <span className="text-[#D4AF37] font-bold">P.S.</span> Remember, you're protected by our 60-day guarantee. The only risk is waiting and missing this opportunity entirely. Our supply is nearly exhausted, and legal pressure could shut us down at any time. <span className="text-white font-semibold">Take action now while you still can.</span>
            </p>
            <p className="text-gray-300">
              <span className="text-[#D4AF37] font-bold">P.P.S.</span> Your wife or partner is waiting for the man she fell in love with to return. <span className="text-[#F59E0B] font-semibold">Don't make her wait any longer.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
