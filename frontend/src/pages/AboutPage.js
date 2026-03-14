import { Link } from 'react-router-dom';
import { ArrowLeft, Users, FlaskConical, Shield, Award } from 'lucide-react';

export const AboutPage = () => {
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
            <Users className="w-10 h-10 text-[#D4AF37]" />
            <h1 className="font-heading text-3xl md:text-4xl font-bold uppercase">
              About Us
            </h1>
          </div>

          <div className="prose prose-invert max-w-none space-y-6 text-gray-300">
            <section>
              <h2 className="font-heading text-2xl font-bold text-white mb-4">Our Story</h2>
              <p>AlphaFuel Pro was born from a simple belief: every man deserves to feel confident, vital, and powerful at any age. Our journey began when our founder, after years of research into ancient civilizations and their remarkable health practices, discovered a powerful combination of natural ingredients that had been used for centuries to support male vitality.</p>
              <p className="mt-4">What started as a personal quest became a mission to help millions of men reclaim their natural masculine energy and confidence.</p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-white mt-10 mb-4">Our Mission</h2>
              <p>Our mission is simple: to provide men with safe, effective, natural solutions that support their overall health and well-being. We believe that optimal male health shouldn't require dangerous pharmaceuticals or invasive procedures.</p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-white mt-10 mb-6">Our Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#121212] border border-[#27272A] p-6">
                  <FlaskConical className="w-8 h-8 text-[#D4AF37] mb-4" />
                  <h3 className="font-heading text-lg font-bold text-white mb-2">Science-Based</h3>
                  <p className="text-gray-400 text-sm">Every ingredient in our formula is backed by clinical research and centuries of traditional use.</p>
                </div>
                <div className="bg-[#121212] border border-[#27272A] p-6">
                  <Shield className="w-8 h-8 text-[#10B981] mb-4" />
                  <h3 className="font-heading text-lg font-bold text-white mb-2">Quality First</h3>
                  <p className="text-gray-400 text-sm">We use only premium, pharmaceutical-grade ingredients sourced from trusted suppliers worldwide.</p>
                </div>
                <div className="bg-[#121212] border border-[#27272A] p-6">
                  <Award className="w-8 h-8 text-[#F59E0B] mb-4" />
                  <h3 className="font-heading text-lg font-bold text-white mb-2">Results-Driven</h3>
                  <p className="text-gray-400 text-sm">We stand behind our products with a 60-day money-back guarantee because we know they work.</p>
                </div>
                <div className="bg-[#121212] border border-[#27272A] p-6">
                  <Users className="w-8 h-8 text-[#60A5FA] mb-4" />
                  <h3 className="font-heading text-lg font-bold text-white mb-2">Customer-Focused</h3>
                  <p className="text-gray-400 text-sm">Your satisfaction is our priority. Our support team is here to help you every step of the way.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-white mt-10 mb-4">Our Products</h2>
              <p>AlphaFuel Pro is manufactured in the USA in an FDA-registered, GMP-certified facility. Every batch is tested for purity, potency, and safety to ensure you receive only the highest quality product.</p>
              <p className="mt-4">We are committed to transparency and honesty in everything we do. That's why we provide detailed information about our ingredients, sourcing, and manufacturing processes.</p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-white mt-10 mb-4">Contact Us</h2>
              <p>We'd love to hear from you. Whether you have questions, feedback, or just want to share your success story, please reach out:</p>
              <div className="bg-[#121212] border border-[#27272A] p-6 mt-4">
                <p><strong className="text-[#D4AF37]">Email:</strong> support@alphafuelpro.com</p>
                <p className="mt-2"><strong className="text-[#D4AF37]">Address:</strong> 1201 N Orange Street Suite #7223, Wilmington, DE, 19801, USA</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
