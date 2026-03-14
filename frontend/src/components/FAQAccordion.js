import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

export const FAQAccordion = () => {
  const faqs = [
    {
      question: "How exactly does AlphaFuel Pro work?",
      answer: "Each capsule contains the precise combination of 7 botanical extracts that repair your body's natural hydraulic flow pathway. These ingredients work together to unstick pressure valves, boost testosterone naturally, and optimize blood flow - the same mechanisms that gave Roman warriors their legendary sexual prowess."
    },
    {
      question: "How long before I see results?",
      answer: "Many men report feeling the first effects within days - improved energy, better mood, and the beginning of restored sexual function. However, for full results, we recommend using AlphaFuel Pro consistently for 3-6 months, as this is how long it takes to fully repair your pressure valve system and see maximum benefits."
    },
    {
      question: "Is it safe?",
      answer: "AlphaFuel Pro is made from 100% natural ingredients that have been used safely for centuries. Unlike prescription ED drugs, our formula works with your body's natural systems rather than forcing artificial results. All ingredients are tested for purity and potency. However, as with any supplement, we recommend consulting your healthcare provider if you have specific medical conditions or take prescription medications."
    },
    {
      question: "Can I use it with other medications?",
      answer: "While AlphaFuel Pro is made from natural ingredients, we always recommend consulting with your healthcare provider before combining any supplement with prescription medications, especially if you're currently taking medications for blood pressure, heart conditions, or erectile dysfunction."
    },
    {
      question: "What if it doesn't work for me?",
      answer: "We offer an unconditional 60-day money-back guarantee. If you're not completely satisfied with your results for any reason, simply contact our customer service team for a full refund. You can even return empty bottles. We take all the risk so you can try AlphaFuel Pro with complete confidence."
    },
    {
      question: "How long will this offer be available?",
      answer: "Due to the complex extraction processes and specialized ingredients required to produce AlphaFuel Pro, our supply is limited. We can only guarantee current pricing while supplies last. Additionally, legal pressure from the pharmaceutical industry is mounting, so we cannot guarantee how long this information will remain available. We recommend securing your supply today to avoid disappointment."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-[#050505] noise-bg relative" id="faq">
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
            <span className="text-white">Still Have</span>{' '}
            <span className="text-gold-gradient">Questions?</span>
          </h2>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-[#121212] border border-[#27272A] px-6 data-[state=open]:border-[#D4AF37]/50"
              >
                <AccordionTrigger 
                  className="text-left font-heading text-lg md:text-xl font-bold uppercase text-white hover:text-[#D4AF37] hover:no-underline py-6"
                  data-testid={`faq-trigger-${index}`}
                >
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQAccordion;
