import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Clock } from 'lucide-react';

export const ContactPage = () => {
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
            <Mail className="w-10 h-10 text-[#D4AF37]" />
            <h1 className="font-heading text-3xl md:text-4xl font-bold uppercase">
              Contact Us
            </h1>
          </div>

          <div className="prose prose-invert max-w-none space-y-6 text-gray-300">
            <p className="text-lg">We're here to help! If you have any questions about our products, orders, or anything else, please don't hesitate to reach out.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <div className="bg-[#121212] border border-[#27272A] p-6 text-center">
                <Mail className="w-10 h-10 text-[#D4AF37] mx-auto mb-4" />
                <h3 className="font-heading text-lg font-bold text-white mb-2">Email Us</h3>
                <p className="text-gray-400 text-sm">support@alphafuelpro.com</p>
              </div>
              <div className="bg-[#121212] border border-[#27272A] p-6 text-center">
                <MapPin className="w-10 h-10 text-[#D4AF37] mx-auto mb-4" />
                <h3 className="font-heading text-lg font-bold text-white mb-2">Our Address</h3>
                <p className="text-gray-400 text-sm">1201 N Orange Street Suite #7223, Wilmington, DE, 19801, USA</p>
              </div>
              <div className="bg-[#121212] border border-[#27272A] p-6 text-center">
                <Clock className="w-10 h-10 text-[#D4AF37] mx-auto mb-4" />
                <h3 className="font-heading text-lg font-bold text-white mb-2">Response Time</h3>
                <p className="text-gray-400 text-sm">We respond within 24-48 business hours</p>
              </div>
            </div>

            <section className="mt-10">
              <h2 className="font-heading text-2xl font-bold text-white mb-6">Frequently Asked Topics</h2>
              
              <div className="space-y-4">
                <div className="bg-[#121212] border border-[#27272A] p-6">
                  <h3 className="font-bold text-white mb-2">Order Status</h3>
                  <p className="text-gray-400 text-sm">For questions about your order status, shipping, or delivery, please include your order number in your email.</p>
                </div>
                <div className="bg-[#121212] border border-[#27272A] p-6">
                  <h3 className="font-bold text-white mb-2">Returns & Refunds</h3>
                  <p className="text-gray-400 text-sm">We offer a 60-day money-back guarantee. Contact us to initiate a return or request a refund.</p>
                </div>
                <div className="bg-[#121212] border border-[#27272A] p-6">
                  <h3 className="font-bold text-white mb-2">Product Questions</h3>
                  <p className="text-gray-400 text-sm">Have questions about AlphaFuel Pro ingredients, dosage, or usage? We're happy to help!</p>
                </div>
              </div>
            </section>

            <section className="mt-10">
              <h2 className="font-heading text-2xl font-bold text-white mb-4">Business Hours</h2>
              <p>Our customer support team is available:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Monday - Friday: 9:00 AM - 6:00 PM EST</li>
                <li>Saturday: 10:00 AM - 4:00 PM EST</li>
                <li>Sunday: Closed</li>
              </ul>
              <p className="mt-4 text-gray-400 text-sm">*Emails received outside business hours will be answered on the next business day.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
