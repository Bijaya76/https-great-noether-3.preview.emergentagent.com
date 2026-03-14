import { motion } from 'framer-motion';
import { AlertTriangle, XCircle, TrendingDown, DollarSign } from 'lucide-react';

export const ProblemAwareness = () => {
  const problems = [
    {
      icon: XCircle,
      title: "Erections That Fail",
      description: "Start strong but go soft right when you need them most"
    },
    {
      icon: AlertTriangle,
      title: "Performance Anxiety",
      description: "The crushing embarrassment of disappointing your partner"
    },
    {
      icon: TrendingDown,
      title: "Drugs Don't Work",
      description: "Prescription drugs barely work and make you feel terrible"
    },
    {
      icon: DollarSign,
      title: "Wasted Money",
      description: "Average man spends $2,000+ annually on treatments that fail"
    }
  ];

  const stats = [
    { value: "40%", label: "of men over 40 struggle with ED" },
    { value: "52%", label: "report performance anxiety during sex" },
    { value: "$4B", label: "spent annually on ED drugs in the US" }
  ];

  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] noise-bg relative">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#EF4444] rounded-full opacity-5 blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6">
            <span className="text-[#EF4444]">Does This Sound</span>{' '}
            <span className="text-white">Familiar?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            You're not alone. Millions of men are silently suffering while the $4 billion ED industry profits from your pain.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#121212] border border-[#27272A] p-6 hover:border-[#EF4444]/50 transition-all duration-300 group"
            >
              <problem.icon className="w-10 h-10 text-[#EF4444] mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-heading text-xl font-bold uppercase text-white mb-2">
                {problem.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#121212] border border-[#27272A] p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-5xl md:text-6xl font-black text-[#F59E0B] mb-2">
                  {stat.value}
                </div>
                <p className="text-gray-400 text-sm uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Warning Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 bg-[#EF4444]/10 border-2 border-[#EF4444]/50 p-6 md:p-8"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 text-[#EF4444] flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-heading text-xl md:text-2xl font-bold uppercase text-[#EF4444] mb-2">
                WARNING
              </h3>
              <p className="text-gray-300 leading-relaxed">
                What you're about to discover could save your marriage... but the <span className="text-white font-semibold">$4 Billion ED Industry doesn't want you to see this</span>. The pharmaceutical companies profit from keeping you dependent on their drugs. What if there was a better way?
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemAwareness;
