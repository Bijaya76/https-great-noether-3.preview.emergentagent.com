import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

export const ScientificReferences = () => {
  const references = [
    { num: 1, url: "https://pubmed.ncbi.nlm.nih.gov/24521101/", title: "PubMed Study on ED" },
    { num: 2, url: "https://onlinelibrary.wiley.com/doi/abs/10.1111/jsm.12457", title: "Wiley Sexual Medicine Journal" },
    { num: 3, url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7108995/", title: "PMC Article" },
    { num: 4, url: "https://www.nature.com/articles/s41467-023-39009-z", title: "Nature Communications" },
    { num: 5, url: "https://www.auajournals.org/doi/10.1016/j.juro.2009.01.002", title: "AUA Journals" },
    { num: 6, url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9294450/", title: "PMC Research" },
    { num: 7, url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3870707/", title: "PMC Clinical Study" },
    { num: 8, url: "https://pubmed.ncbi.nlm.nih.gov/24297884/", title: "PubMed Research" },
    { num: 9, url: "https://www.frontiersin.org/journals/endocrinology/articles/10.3389/fendo.2024.1412369/full", title: "Frontiers in Endocrinology" },
    { num: 10, url: "https://academic.oup.com/jsm/article/21/4/296/7614307", title: "Oxford Academic JSM" },
    { num: 11, url: "https://www.bumc.bu.edu/sexualmedicine/physicianinformation/epidemiology-of-ed/", title: "BU Sexual Medicine" },
    { num: 12, url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5503428/", title: "PMC Article" },
    { num: 13, url: "https://www.ncbi.nlm.nih.gov/books/NBK562253/", title: "NCBI Books" },
    { num: 14, url: "https://www.nature.com/articles/s41598-023-48778-y", title: "Nature Scientific Reports" },
    { num: 15, url: "https://www.statista.com/statistics/1551761/erectile-dysfunction-prevalence-us-men-age/", title: "Statista ED Statistics" },
  ];

  return (
    <section className="py-16 bg-[#050505] border-t border-[#27272A]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="font-heading text-xl font-bold uppercase text-white mb-6 text-center">
            Scientific References
          </h3>
          
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-3 justify-center">
              {references.map((ref) => (
                <a
                  key={ref.num}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gray-500 hover:text-[#D4AF37] text-xs transition-colors duration-200"
                  title={ref.title}
                >
                  [{ref.num}]
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ScientificReferences;
