import { Link } from 'react-router-dom';
import { ArrowLeft, DollarSign } from 'lucide-react';

export const AffiliatePage = () => {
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
            <DollarSign className="w-10 h-10 text-[#10B981]" />
            <h1 className="font-heading text-3xl md:text-4xl font-bold uppercase">
              Affiliate Disclosure
            </h1>
          </div>

          <div className="prose prose-invert max-w-none space-y-6 text-gray-300">
            <div className="bg-[#10B981]/10 border border-[#10B981]/30 p-6 mb-8">
              <p className="text-[#10B981] font-semibold">
                Transparency Notice: This website contains affiliate links. Please read this disclosure for more information.
              </p>
            </div>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Affiliate Relationship</h2>
              <p>This website is owned and operated by an independent affiliate marketer. We participate in affiliate marketing programs, which means we may receive commissions on qualifying purchases made through links on this website.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">How Affiliate Links Work</h2>
              <p>When you click on an affiliate link on our website and make a purchase, we may receive a commission from the seller at no additional cost to you. This commission helps support the operation of this website and allows us to continue providing valuable content.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Product Recommendations</h2>
              <p>We only recommend products that we believe may be valuable to our visitors. However, our recommendations should not be taken as professional medical, legal, or financial advice. Always do your own research before making any purchase decision.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">No Additional Cost</h2>
              <p>Using our affiliate links does not add any additional cost to your purchase. The price you pay is the same whether you use our affiliate link or go directly to the vendor's website.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Third-Party Products</h2>
              <p>We are not responsible for the quality, safety, or legality of products sold by third-party vendors. We encourage you to read all product information, reviews, and terms of service before making a purchase.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Approved Markets</h2>
              <p>The products promoted on this website are approved for sale and shipping to the following countries:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>United States (USA)</li>
                <li>Canada</li>
                <li>United Kingdom (UK)</li>
                <li>Australia</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">FTC Compliance</h2>
              <p>In accordance with the Federal Trade Commission (FTC) guidelines, we disclose that we may receive monetary compensation for our endorsements and recommendations. This disclosure is made to ensure full compliance with FTC regulations regarding affiliate marketing.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">Contact Us</h2>
              <p>If you have any questions about our affiliate relationships, please contact us at:</p>
              <p className="mt-4">
                <strong className="text-[#D4AF37]">Email:</strong> affiliates@alphafuelpro.com
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AffiliatePage;
