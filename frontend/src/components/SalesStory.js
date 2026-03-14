import { motion } from 'framer-motion';

// Product images
const ROMAN_MODERN_IMAGE = "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/pt406os2_sec10.png";
const BLOOD_FLOW_IMAGE = "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/se5hatc1_s13img2.png";

export const SalesStory = () => {
  return (
    <section className="py-20 md:py-32 bg-[#050505] noise-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-6">
              <span className="font-semibold text-white">My name is Jake Stevens</span>, and what I'm about to share may shock you...
            </p>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-6">
              Because it explains why you're still struggling with limp, lifeless erections... why that crushing performance anxiety keeps destroying intimate moments... <span className="text-[#F59E0B] font-semibold">even though you've tried ED drugs and every other "option" modern medicine offers.</span>
            </p>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
              I'm a pharmaceutical research coordinator who studies ancient populations. And as strange as it might sound, that work has uncovered secrets about male sexual health that can change your life today.
            </p>
          </motion.div>

          {/* The Roman Discovery */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-tight text-white mb-8">
              The Roman Discovery That <span className="text-gold-gradient">Changes Everything</span>
            </h2>

            {/* Roman vs Modern Man Image */}
            <div className="my-8 flex justify-center">
              <img 
                src={ROMAN_MODERN_IMAGE} 
                alt="Ancient Roman warrior vs modern man" 
                className="w-full max-w-2xl rounded-sm border border-[#27272A]"
              />
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I've studied thousands of ancient remains over the years, but nothing prepared me for what I found in the ruins of ancient Rome.
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              When I analyzed the preserved remains of Roman soldiers - men who conquered most of the known world - I discovered something extraordinary.
            </p>

            <div className="bg-[#121212] border-l-4 border-[#D4AF37] p-6 my-8">
              <p className="text-white text-xl font-semibold italic">
                "These warriors maintained legendary sexual prowess well into their 60s and 70s. Historical accounts describe their ability to satisfy multiple partners in a single night..."
              </p>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Meanwhile, here in the 21st century, we spend <span className="text-[#EF4444] font-semibold">$4 billion annually on ED drugs</span>... and still, by age 50, nearly 40% of men can't get it up when it matters.
            </p>
          </motion.div>

          {/* Personal Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-tight text-white mb-8">
              My Wife's <span className="text-[#EF4444]">Ultimatum</span>
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              This discovery became deeply personal when my wife Lisa looked me dead in the eye at Romano's Restaurant and said something that almost broke me...
            </p>

            <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 p-6 my-8">
              <p className="text-white text-xl italic">
                "You haven't touched me in months, Jake. Are you even attracted to me anymore?"
              </p>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              You have to understand, Lisa and I had been married for 22 years. We'd always had an incredible sex life - the kind other couples envied.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              But over the past year, I'd been struggling with something I never thought would happen to me:
            </p>

            <ul className="space-y-3 mb-6">
              {[
                "Erections that started strong but went limp during sex",
                "Performance anxiety that made everything worse",
                "Side effects that made me dizzy and nauseous",
                "The crushing shame of disappointing the woman I loved"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-300">
                  <span className="text-[#EF4444] mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="text-gray-300 text-lg leading-relaxed">
              If anyone should have had access to the best treatments, it was me - I work inside the pharmaceutical industry. <span className="text-white font-semibold">But nothing was working.</span>
            </p>
          </motion.div>

          {/* The Breaking Point */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-tight text-white mb-8">
              The <span className="text-[#EF4444]">Breaking Point</span>
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              The worst came on a night I'll never forget. We were at Romano's - the same restaurant where we'd had our first date 22 years earlier.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              When I walked back from the bathroom, there was Lisa at the bar, talking to some good-looking guy in an expensive suit. She wasn't just talking. She was <span className="text-white font-semibold">animated. Laughing. Touching her hair. Leaning into him.</span>
            </p>

            <div className="bg-[#121212] border-l-4 border-[#EF4444] p-6 my-8">
              <p className="text-white text-xl font-semibold italic">
                "I need to be wanted, Jake. I need to be touched. And if you can't get it up anymore... maybe I need to find a real man who can."
              </p>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              As I sat there, watching my wife flirt with another man, I made a promise to myself...
            </p>

            <p className="text-[#F59E0B] text-xl font-semibold">
              I would find out what was really destroying my sexual performance, no matter how long it took or where it led me.
            </p>
          </motion.div>

          {/* The Discovery */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-tight text-white mb-8">
              The Scientific <span className="text-gold-gradient">Breakthrough</span>
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              After four months of research hitting dead ends, I started asking a different question:
            </p>

            <p className="text-white text-xl font-semibold mb-6">
              How is it possible that the male sexual system - designed by evolution to work reliably for reproduction - fails so easily in modern men?
            </p>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Think about it. This system worked perfectly for thousands of years of human history. Yet today, with all our medical advances, it's failing at unprecedented rates?
            </p>

            <div className="bg-[#1E3A8A]/20 border border-[#1E3A8A]/50 p-6 my-8">
              <p className="text-white text-lg">
                <span className="font-semibold">The Answer:</span> Recent archaeological studies show that ancient populations had completely different cardiovascular and hormonal profiles than what we see today. These weren't men struggling with the metabolic dysfunction we consider "normal."
              </p>
            </div>

            {/* Blood Flow Diagram */}
            <div className="my-8 flex justify-center bg-[#121212] p-6 border border-[#27272A]">
              <img 
                src={BLOOD_FLOW_IMAGE} 
                alt="Blood flow hydraulic system diagram" 
                className="w-full max-w-md"
              />
            </div>

            <p className="text-gray-300 text-lg leading-relaxed">
              They maintained <span className="text-[#F59E0B] font-semibold">robust blood flow, optimal hormone levels, and powerful sexual function</span> throughout their lives. But somewhere along the way, we'd lost this natural masculine vitality.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SalesStory;
