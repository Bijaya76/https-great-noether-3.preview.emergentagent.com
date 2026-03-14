import { motion } from 'framer-motion';
import { Shield, Check } from 'lucide-react';

const AFFILIATE_LINK = "https://mwebaxo.com/11946/25459/7/BIJAYAKUMARBARIK";

export const GuaranteeSection = () => {
  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] noise-bg relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-[#121212] border-2 border-[#10B981] p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Shield Badge */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 md:w-40 md:h-40 bg-[#10B981]/10 border-4 border-[#10B981] rounded-full flex items-center justify-center">
                  <Shield className="w-16 h-16 md:w-20 md:h-20 text-[#10B981]" />
                </div>
              </div>

              {/* Content */}
              <div className="text-center md:text-left">
                <h2 className="font-heading text-2xl md:text-4xl font-bold uppercase text-white mb-4">
                  Ironclad <span className="text-[#10B981]">60-Day</span> Money-Back Guarantee
                </h2>
                
                <p className="text-gray-300 leading-relaxed mb-6">
                  I'm so confident AlphaFuel Pro will transform your sexual performance that I'm backing it with an unconditional 60-day guarantee.
                </p>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                    <span>Order your supply today</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                    <span>Use it exactly as directed for 60 days</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                    <span>Experience the transformation yourself</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                    <span>If not completely satisfied, get every penny back</span>
                  </div>
                </div>

                <p className="text-[#F59E0B] font-semibold text-lg mb-6">
                  No questions asked. No hassles. No fine print. You can even return empty bottles and still get your full refund.
                </p>

                <a
                  href={AFFILIATE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="guarantee-cta"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold uppercase tracking-wide text-lg transition-all duration-300"
                >
                  Claim Risk-Free Now
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GuaranteeSection;
