import { motion } from 'framer-motion';
import { AlertTriangle, Clock, Package } from 'lucide-react';

const AFFILIATE_LINK = "https://mwebaxo.com/11946/25459/7/BIJAYAKUMARBARIK";

export const UrgencySection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#0A0A0A] noise-bg relative">
      <div className="container mx-auto px-4 relative z-10">
        {/* Supply Warning */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#EF4444]/10 border-2 border-[#EF4444] p-6 md:p-8 max-w-4xl mx-auto mb-12"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-10 h-10 text-[#EF4444] flex-shrink-0" />
            <div>
              <h3 className="font-heading text-xl md:text-2xl font-bold uppercase text-[#EF4444] mb-3">
                URGENT: Limited Supply Warning
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                As I'm writing this, we have <span className="text-white font-semibold">fewer than 500 bottles remaining</span>. Creating stable, effective botanical extracts is incredibly complex. These specialized ingredients must be sourced from specific regions worldwide under precise conditions.
              </p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-[#EF4444]">•</span>
                  Tongkat Ali requires harvesting from specific Malaysian forests
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#EF4444]">•</span>
                  Each extraction process takes 8-12 weeks under controlled conditions
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#EF4444]">•</span>
                  4-6 months between batches due to complexity
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Two Paths */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-center text-white mb-10">
            Two Paths. <span className="text-gold-gradient">One Choice.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Path A */}
            <div className="bg-[#121212] border border-[#EF4444]/30 p-6 md:p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#EF4444] font-heading text-2xl font-bold">A</span>
                </div>
                <h3 className="font-heading text-xl font-bold uppercase text-[#EF4444]">
                  Do Nothing
                </h3>
              </div>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-[#EF4444] mt-1">✗</span>
                  Keep using drugs that barely work and might cripple you
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EF4444] mt-1">✗</span>
                  Continue disappointing your partner night after night
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EF4444] mt-1">✗</span>
                  Live with performance anxiety and sexual shame
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EF4444] mt-1">✗</span>
                  Face inevitable relationship problems
                </li>
              </ul>
            </div>

            {/* Path B */}
            <div className="bg-[#121212] border-2 border-[#D4AF37] p-6 md:p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-[#D4AF37]/20 border border-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#D4AF37] font-heading text-2xl font-bold">B</span>
                </div>
                <h3 className="font-heading text-xl font-bold uppercase text-[#D4AF37]">
                  Reclaim Your Power
                </h3>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  Repair the hydraulic flow pathway humans maintained for millennia
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  Experience long lasting erections naturally
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  Satisfy your partner like never before
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  Save thousands on prescription drugs
                </li>
              </ul>
            </div>
          </div>

          <p className="text-center text-gray-400 mt-8">
            The choice is yours. But remember: <span className="text-white">doing nothing is still a choice</span> - and it's the choice to stay exactly where you are.
          </p>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="urgency-cta"
            className="inline-flex items-center justify-center px-10 py-5 bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold uppercase tracking-wide text-xl transition-all duration-300 animate-pulse-gold"
          >
            Secure My AlphaFuel Pro Supply Now
          </a>
          <p className="text-gray-500 text-sm mt-4">
            Before This Opportunity Disappears Forever
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default UrgencySection;
