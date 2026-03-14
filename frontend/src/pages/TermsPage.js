import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

export const TermsPage = () => {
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
            <FileText className="w-10 h-10 text-[#D4AF37]" />
            <h1 className="font-heading text-3xl md:text-4xl font-bold uppercase">
              Terms & Conditions
            </h1>
          </div>

          <div className="prose prose-invert max-w-none space-y-6 text-gray-300">
            <p className="text-sm text-gray-500">Last updated: December 2025</p>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">1. Agreement to Terms</h2>
              <p>By accessing and using the AlphaFuel Pro website, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use our website or purchase our products.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">2. Products and Services</h2>
              <p>AlphaFuel Pro offers dietary supplements. Our products are not intended to diagnose, treat, cure, or prevent any disease. Results may vary from individual to individual.</p>
              <p className="mt-4">We reserve the right to modify or discontinue any product without notice. Prices are subject to change without notice.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">3. Orders and Payment</h2>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>All orders are subject to acceptance and availability</li>
                <li>We reserve the right to refuse any order</li>
                <li>Payment must be received before orders are shipped</li>
                <li>Prices are listed in USD unless otherwise stated</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">4. Shipping and Delivery</h2>
              <p>We ship to the following countries: USA, Canada, UK, and Australia. Shipping times may vary depending on location and carrier. We are not responsible for delays caused by customs or other factors outside our control.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">5. Return and Refund Policy</h2>
              <p>We offer a 60-day money-back guarantee. If you are not satisfied with your purchase, you may return the product within 60 days for a full refund of the purchase price (excluding shipping costs).</p>
              <p className="mt-4">To initiate a return, please contact our customer service team.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">6. Intellectual Property</h2>
              <p>All content on this website, including text, graphics, logos, images, and software, is the property of AlphaFuel Pro and is protected by copyright and trademark laws. Unauthorized use is prohibited.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">7. Limitation of Liability</h2>
              <p>To the fullest extent permitted by law, AlphaFuel Pro shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our products or services.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">8. Governing Law</h2>
              <p>These terms shall be governed by and construed in accordance with the laws of the State of Delaware, United States, without regard to its conflict of law provisions.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">9. Contact Information</h2>
              <p>For questions about these Terms & Conditions, please contact:</p>
              <p className="mt-4">
                <strong className="text-[#D4AF37]">Email:</strong> legal@alphafuelpro.com<br />
                <strong className="text-[#D4AF37]">Address:</strong> 1201 N Orange Street Suite #7223, Wilmington, DE, 19801, USA
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
