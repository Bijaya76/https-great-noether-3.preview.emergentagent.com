import { motion } from 'framer-motion';
import { Sparkles, Heart, Zap } from 'lucide-react';

// Product images
const COUPLE_IMAGE = "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/h713xyre_s18bximg3.png";
const ROMAN_MODERN_IMAGE = "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/pt406os2_sec10.png";

export const TransformationStory = () => {
  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] noise-bg relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37] rounded-full opacity-5 blur-[150px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6">
              <span className="text-white">My</span>{' '}
              <span className="text-gold-gradient">Miraculous Transformation</span>
            </h2>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              When I first created my crude version of this ancient formula in that Roman herb shop, I was skeptical. Who could blame me?
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              But I was desperate, so I took my first dose before dinner.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              About <span className="text-[#F59E0B] font-semibold">20 minutes later</span>, something happened that I hadn't felt in months.
            </p>

            {/* Visual Highlight Box */}
            <div className="bg-[#121212] border-l-4 border-[#D4AF37] p-6 my-8">
              <p className="text-white text-xl italic leading-relaxed">
                "I can't describe it perfectly, but I felt a <span className="text-[#F59E0B]">sign of life</span> down there. Like little electrical tingles throughout my body. Blood was heading in that direction, trying to get in."
              </p>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed">
              I got firmer - not fully hard, but noticeably more firm than I'd been in almost a year.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              The next day, I took another dose. It wasn't more than a few minutes before I felt a certain sensation of relaxation down there. <span className="text-white font-semibold">Like something was loosening up.</span>
            </p>

            {/* Progress Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-10">
              <div className="bg-[#121212] border border-[#27272A] p-6 text-center">
                <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
                <p className="text-white font-semibold">Day 1</p>
                <p className="text-gray-400 text-sm">First tingles of life</p>
              </div>
              <div className="bg-[#121212] border border-[#27272A] p-6 text-center">
                <Zap className="w-8 h-8 text-[#F59E0B] mx-auto mb-3" />
                <p className="text-white font-semibold">Day 2</p>
                <p className="text-gray-400 text-sm">Noticeable firmness</p>
              </div>
              <div className="bg-[#121212] border border-[#27272A] p-6 text-center">
                <Heart className="w-8 h-8 text-[#EF4444] mx-auto mb-3" />
                <p className="text-white font-semibold">Week 1</p>
                <p className="text-gray-400 text-sm">Full transformation</p>
              </div>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed">
              I could feel blood rushing to fill the gaps that were opening up. Those gaps got bigger and bigger. And then I started getting bigger and bigger.
            </p>

            <p className="text-white text-xl font-semibold leading-relaxed">
              Until I looked down to see nothing short of a long lasting erection - <span className="text-[#F59E0B]">bigger than anything I'd seen in many, many years.</span>
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              I immediately called Lisa back to our hotel room.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              What happened next... well, I'll spare you the details, but <span className="text-white font-semibold">three hours later</span>, we were completely exhausted and happier than we'd been in over a year.
            </p>

            {/* Lisa's Quote */}
            <div className="bg-[#D4AF37]/10 border-2 border-[#D4AF37] p-8 my-10">
              <p className="text-white text-xl md:text-2xl italic text-center leading-relaxed">
                "Jake, I don't know what happened, but we need to bottle whatever you did and take it home with us."
              </p>
              <p className="text-[#D4AF37] text-center mt-4 font-semibold">
                — Lisa, My Wife
              </p>
            </div>

            {/* Happy Couple Image */}
            <div className="mt-10 flex justify-center">
              <img 
                src={COUPLE_IMAGE} 
                alt="Happy intimate couple" 
                className="w-full max-w-md rounded-sm border border-[#27272A] opacity-90"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TransformationStory;
