import { motion } from 'framer-motion';
import { Leaf, Zap, Flame, Shield, Heart, Sparkles, FlaskConical } from 'lucide-react';

export const IngredientsGrid = () => {
  const ingredients = [
    {
      icon: Leaf,
      name: "Urtica Dioica",
      subtitle: "Stinging Nettle",
      role: "The Pressure Valve Repairer",
      benefits: [
        "Roman soldiers carried this 'weedy' plant everywhere for sexual vitality",
        "Contains compounds that 'unstick' blocked pressure valves in your erectile system",
        "2022 study in Frontiers in Pharmacology proved it relaxes smooth muscle tissue"
      ],
      highlight: "Works like a master key that unlocks your entire hydraulic system"
    },
    {
      icon: Zap,
      name: "Eurycoma Longifolia",
      subtitle: "Tongkat Ali",
      role: "The Testosterone Amplifier",
      benefits: [
        "Southeast Asian warriors used this to maintain 'battle readiness'",
        "Multiple clinical trials show it boosts testosterone by up to 37%",
        "Not synthetic hormones - your actual, God-given testosterone"
      ],
      highlight: "Men had hormone levels of 20 years younger after 12 weeks"
    },
    {
      icon: Flame,
      name: "Epimedium",
      subtitle: "Horny Goat Weed",
      role: "The Natural ED Supplement",
      benefits: [
        "Used by Chinese emperors to maintain their extensive royal duties",
        "Contains icariin - works almost exactly like ED drugs but from nature",
        "Blocks the same PDE5 enzyme as prescription drugs, without side effects"
      ],
      highlight: "Provides ED drug-like effect naturally and safely"
    },
    {
      icon: Shield,
      name: "Serenoa Repens",
      subtitle: "Saw Palmetto",
      role: "The Circulation Optimizer",
      benefits: [
        "Blocks PDE5 enzyme for enhanced blood flow",
        "Cranks up nitric oxide production - the 'green light' for erections",
        "Stops testosterone conversion to DHT (testosterone's 'evil twin')"
      ],
      highlight: "Keeps more good testosterone while eliminating the bad"
    },
    {
      icon: Heart,
      name: "Wild Yam Root",
      subtitle: "Extract",
      role: "The Pathway Activator",
      benefits: [
        "Works on the same NO/cGMP signaling system as prescription ED drugs",
        "Studies show improved blood flow to reproductive tissues",
        "Another key that unlocks different doors in your hydraulic system"
      ],
      highlight: "Provides natural pathway support without side effects"
    },
    {
      icon: Sparkles,
      name: "Boron",
      subtitle: "Trace Mineral",
      role: "The Hormone Optimizer",
      benefits: [
        "Trace mineral most men are severely deficient in",
        "Studies show it boosts free testosterone by up to 28% in just one week",
        "Simultaneously drops estrogen by 39%"
      ],
      highlight: "More testosterone + less estrogen = dramatically better function"
    },
    {
      icon: FlaskConical,
      name: "Sarsaparilla Root",
      subtitle: "Extract",
      role: "The System Protector",
      benefits: [
        "The 'cleanup crew' that maintains your entire vascular system",
        "Works through antioxidant and anti-inflammatory pathways",
        "Keeps blood vessels healthy and functioning optimally"
      ],
      highlight: "Your hydraulic system is only as strong as your weakest vessel"
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-[#050505] noise-bg relative" id="ingredients">
      {/* Background accents */}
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
            Clinically Researched Formula
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6">
            <span className="text-white">The Seven</span>{' '}
            <span className="text-gold-gradient">Ancient Guardians</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Each ingredient was chosen based on rigorous clinical research and specific mechanisms of action that address the underlying cause of modern sexual dysfunction.
          </p>
        </motion.div>

        {/* Ingredients Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ingredients.map((ingredient, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`bg-[#121212] border border-[#27272A] p-6 hover:border-[#D4AF37] transition-all duration-300 group ${
                index === 6 ? 'lg:col-span-3 lg:max-w-md lg:mx-auto' : ''
              }`}
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors duration-300">
                  <ingredient.icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold uppercase text-white">
                    {ingredient.name}
                  </h3>
                  <p className="text-[#D4AF37] text-sm">
                    {ingredient.subtitle}
                  </p>
                </div>
              </div>

              {/* Role Badge */}
              <div className="inline-block bg-[#1E3A8A]/30 text-[#60A5FA] text-xs font-semibold uppercase tracking-wider px-3 py-1 mb-4">
                {ingredient.role}
              </div>

              {/* Benefits */}
              <ul className="space-y-2 mb-4">
                {ingredient.benefits.map((benefit, bIndex) => (
                  <li key={bIndex} className="flex items-start gap-2 text-gray-400 text-sm">
                    <span className="text-[#D4AF37] mt-1 flex-shrink-0">•</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Highlight */}
              <div className="border-t border-[#27272A] pt-4 mt-auto">
                <p className="text-[#F59E0B] text-sm font-semibold">
                  {ingredient.highlight}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Synergy Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-[#121212] border-2 border-[#D4AF37] p-8 max-w-3xl mx-auto text-center"
        >
          <h3 className="font-heading text-2xl font-bold uppercase text-white mb-4">
            The Synergistic Effect
          </h3>
          <p className="text-gray-300 leading-relaxed">
            When these seven ingredients work together, they recreate the sophisticated sexual physiology discovered in those Roman remains. Each ingredient plays a specific role, like specialists on a medical team, handling different aspects of sexual function improvement.
          </p>
          <p className="text-[#F59E0B] font-semibold mt-4">
            This is the same natural vitality those ancient warriors maintained... without drugs or synthetic hormones.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default IngredientsGrid;
