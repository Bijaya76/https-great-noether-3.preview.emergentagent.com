import { motion } from 'framer-motion';
import { Pill, Syringe, Utensils, Activity } from 'lucide-react';

export const DestructionMethods = () => {
  const methods = [
    {
      icon: Pill,
      number: "01",
      title: "The Pharmaceutical Deception",
      description: "While ED drugs temporarily force blood flow, they actually damage your body's natural erectile mechanisms. ED drugs work by artificially manipulating nitric oxide pathways - but this creates dependency and can permanently impair your natural function.",
      highlight: "The very system designed to give you erections naturally gets weaker with every pill."
    },
    {
      icon: Syringe,
      number: "02",
      title: "The Testosterone Trap",
      description: "Synthetic testosterone replacement shuts down your body's natural hormone production. What starts as 'treatment' becomes a lifelong dependency that often makes the problem worse.",
      highlight: "Studies show TRT can actually increase cardiovascular problems and reduce natural sexual function."
    },
    {
      icon: Utensils,
      number: "03",
      title: "The Lifestyle Assault",
      description: "Processed foods, environmental toxins, and chronic stress have created a perfect storm of sexual dysfunction. Modern men are exposed to hormone-disrupting chemicals that ancient populations never encountered.",
      highlight: "Our sedentary lifestyles and high-stress environments systematically destroy the very systems that maintain sexual function."
    },
    {
      icon: Activity,
      number: "04",
      title: "The Metabolic Catastrophe",
      description: "The rise of metabolic syndrome, insulin resistance, and chronic inflammation has fundamentally altered male physiology.",
      highlight: "Archaeological evidence is clear: When human populations shifted to processed foods and sedentary lifestyles, sexual dysfunction exploded."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] noise-bg relative">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#1E3A8A] rounded-full opacity-5 blur-[150px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6">
            <span className="text-[#EF4444]">4 Ways</span>{' '}
            <span className="text-white">Modern Medicine Is</span>
            <br />
            <span className="text-white">Destroying Your</span>{' '}
            <span className="text-gold-gradient">Natural Sexual Power</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {methods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#121212] border border-[#27272A] p-8 hover:border-[#D4AF37]/50 transition-all duration-300 group"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-center justify-center group-hover:bg-[#EF4444]/20 transition-colors duration-300">
                    <method.icon className="w-8 h-8 text-[#EF4444]" />
                  </div>
                </div>
                <div>
                  <div className="text-[#D4AF37] text-sm font-bold uppercase tracking-wider mb-2">
                    Destruction Method #{method.number}
                  </div>
                  <h3 className="font-heading text-2xl font-bold uppercase text-white mb-4">
                    {method.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-4">
                    {method.description}
                  </p>
                  <p className="text-[#F59E0B] font-semibold">
                    {method.highlight}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Solution Teaser */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="bg-[#121212] border-2 border-[#D4AF37] p-8 md:p-12 max-w-3xl mx-auto">
            <h3 className="font-heading text-2xl md:text-3xl font-bold uppercase text-white mb-4">
              The Best Option: <span className="text-gold-gradient">Repair Your Ancient Hydraulic Power</span>
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              The breakthrough wasn't to force more blood flow with drugs... It was to <span className="text-[#F59E0B] font-semibold">repair the natural mechanisms</span> that maintained sexual function for thousands of years.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DestructionMethods;
