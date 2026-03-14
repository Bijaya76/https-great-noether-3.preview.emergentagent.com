import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

export const DisclaimerPage = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="container mx-auto px-4 py-12">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#F59E0B] mb-8 transition-colors"
          data-testid="back-to-home"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <AlertTriangle className="w-10 h-10 text-[#F59E0B]" />
            <h1 className="font-heading text-3xl md:text-4xl font-bold uppercase">
              Disclaimer
            </h1>
          </div>

          <div className="prose prose-invert max-w-none space-y-6 text-gray-300">
            <div className="bg-[#121212] border border-[#F59E0B]/30 p-6 mb-8">
              <p className="text-[#F59E0B] font-semibold">
                IMPORTANT: Please read this disclaimer carefully before using our website or purchasing our products.
              </p>
            </div>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">FDA Disclaimer</h2>
              <p>The statements made on this website have not been evaluated by the Food and Drug Administration (FDA). The products sold on this website are not intended to diagnose, treat, cure, or prevent any disease. The information provided on this website is for informational purposes only and is not intended as a substitute for advice from your physician or other healthcare professional.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Medical Disclaimer</h2>
              <p>The content on this website is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>
              <p className="mt-4">Never disregard professional medical advice or delay in seeking it because of something you have read on this website. If you think you may have a medical emergency, call your doctor or emergency services immediately.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Results Disclaimer</h2>
              <p>Individual results may vary. The testimonials and examples used on this website are exceptional results, which do not apply to the average purchaser, and are not intended to represent or guarantee that anyone will achieve the same or similar results.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Product Claims</h2>
              <p>Any claims or representations made about specific products on this website have not been evaluated by the FDA and are not intended to diagnose, treat, cure, or prevent any disease.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Testimonials</h2>
              <p>Testimonials appearing on this website are received from actual customers. They are individual experiences and results vary. We do not claim that they are typical results that consumers will generally achieve.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">External Links</h2>
              <p>This website may contain links to external websites that are not provided or maintained by or in any way affiliated with AlphaFuel Pro. Please note that we do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Limitation of Liability</h2>
              <p>Under no circumstances shall AlphaFuel Pro be liable for any direct, indirect, incidental, special, or consequential damages that result from the use of, or the inability to use, our products or the information contained on this website.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Age Requirement</h2>
              <p>Our products are intended for use by adults 18 years of age and older. If you are under 18, please do not use this website or purchase our products.</p>
            </section>

            <div className="bg-[#121212] border border-[#27272A] p-6 mt-8">
              <p className="text-gray-400 text-sm">
                By using this website and/or purchasing our products, you acknowledge that you have read and understand this disclaimer and agree to be bound by its terms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerPage;
