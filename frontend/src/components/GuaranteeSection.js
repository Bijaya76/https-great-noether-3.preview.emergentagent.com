import { motion } from 'framer-motion';
import { Shield, Check } from 'lucide-react';

const AFFILIATE_LINK = "https://mwebaxo.com/11946/25459/7/BIJAYAKUMARBARIK";
const INTIMATE_COUPLE_IMAGE = "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/1hmxb92t_s18bximg1.png";

export const GuaranteeSection = () => {
  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] noise-bg relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Intimate Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <img 
              src={INTIMATE_COUPLE_IMAGE} 
              alt="Happy intimate couple" 
              className="w-full rounded-sm border border-[#27272A] opacity-90"
            />
          </motion.div>

          {/* Guarantee Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-[#121212] border-2 border-[#10B981] p-8 md:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-[#10B981]/10 border-4 border-[#10B981] rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-10 h-10 text-[#10B981]" />
                </div>
                <div>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold uppercase text-white">
                    Ironclad <span className="text-[#10B981]">60-Day</span>
                  </h2>
                  <p className="font-heading text-xl md:text-2xl font-bold uppercase text-white">
                    Money-Back Guarantee
                  </p>
                </div>
              </div>
              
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

              <p className="text-[#F59E0B] font-semibold mb-6">
                No questions asked. No hassles. No fine print. You can even return empty bottles and still get your full refund.
              </p>

              <a
                href={AFFILIATE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="guarantee-cta"
                className="inline-flex items-center justify-center w-full px-8 py-4 bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold uppercase tracking-wide text-lg transition-all duration-300"
              >
                Claim Risk-Free Now
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;
