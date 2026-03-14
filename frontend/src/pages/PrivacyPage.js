import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export const PrivacyPage = () => {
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
            <Shield className="w-10 h-10 text-[#D4AF37]" />
            <h1 className="font-heading text-3xl md:text-4xl font-bold uppercase">
              Privacy Policy
            </h1>
          </div>

          <div className="prose prose-invert max-w-none space-y-6 text-gray-300">
            <p className="text-sm text-gray-500">Last updated: December 2025</p>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
              <p>When you visit our website or make a purchase, we collect certain information about you, including:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Personal identification information (Name, email address, phone number, etc.)</li>
                <li>Billing and shipping address</li>
                <li>Payment information (processed securely through our payment processor)</li>
                <li>Browser type, IP address, and device information</li>
                <li>Pages visited and time spent on our website</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Process and fulfill your orders</li>
                <li>Send you order confirmations and shipping updates</li>
                <li>Respond to your questions and requests</li>
                <li>Improve our website and customer service</li>
                <li>Send promotional communications (with your consent)</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">3. Information Sharing</h2>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Service providers who assist in our operations (payment processors, shipping carriers)</li>
                <li>Legal authorities when required by law</li>
                <li>Business partners with your explicit consent</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">4. Data Security</h2>
              <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All payment transactions are encrypted using SSL technology.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">5. Cookies</h2>
              <p>Our website uses cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, but this may affect some functionality of our website.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">6. Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Access your personal data</li>
                <li>Request correction of your data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of marketing communications</li>
                <li>Lodge a complaint with a supervisory authority</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">7. Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at:</p>
              <p className="mt-4">
                <strong className="text-[#D4AF37]">Email:</strong> privacy@alphafuelpro.com<br />
                <strong className="text-[#D4AF37]">Address:</strong> 1201 N Orange Street Suite #7223, Wilmington, DE, 19801, USA
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
