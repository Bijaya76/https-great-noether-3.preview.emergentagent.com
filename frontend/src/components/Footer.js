import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

const AFFILIATE_LINK = "https://mwebaxo.com/11946/25459/7/BIJAYAKUMARBARIK";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const legalLinks = [
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'Disclaimer', path: '/disclaimer' },
    { name: 'Affiliate Disclosure', path: '/affiliate' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const approvedCountries = ['USA', 'Canada', 'UK', 'Australia'];

  return (
    <footer className="bg-[#050505] border-t border-[#27272A] pt-12 pb-24 md:pb-12">
      <div className="container mx-auto px-4">
        {/* Logo & Tagline */}
        <div className="text-center mb-8">
          <h3 className="font-heading text-2xl font-bold text-white mb-2">
            Alpha<span className="text-[#D4AF37]">Fuel</span> Pro
          </h3>
          <p className="text-gray-500 text-sm">
            Reclaim Your Ancient Sexual Power
          </p>
        </div>

        {/* Approved Countries */}
        <div className="flex justify-center gap-4 mb-8">
          {approvedCountries.map((country) => (
            <span 
              key={country} 
              className="text-xs text-gray-500 bg-[#121212] px-3 py-1 border border-[#27272A]"
            >
              {country}
            </span>
          ))}
        </div>

        {/* Legal Links */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8">
          {legalLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-gray-500 hover:text-[#D4AF37] text-sm transition-colors duration-200"
              data-testid={`footer-link-${link.path.slice(1)}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Affiliate Link */}
        <div className="text-center mb-8">
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#F59E0B] text-sm font-semibold transition-colors duration-200"
            data-testid="footer-affiliate-link"
          >
            <Shield className="w-4 h-4" />
            Order AlphaFuel Pro Now
          </a>
        </div>

        {/* FDA Disclaimer */}
        <div className="max-w-3xl mx-auto mb-8">
          <p className="text-gray-600 text-xs text-center leading-relaxed">
            Statements on this website have not been evaluated by the Food and Drug Administration. 
            Products are not intended to diagnose, treat, cure or prevent any disease. 
            If you are pregnant, nursing, taking medication, or have a medical condition, 
            consult your physician before using our products.
          </p>
        </div>

        {/* BuyGoods Notice */}
        <div className="bg-[#121212] border border-[#27272A] p-6 max-w-4xl mx-auto mb-8">
          <div className="text-center">
            <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">
              BuyGoods
            </p>
            <p className="text-gray-600 text-xs leading-relaxed">
              BuyGoods is the retailer of this product. BuyGoods is a registered trademark of BuyGoods, 
              a Delaware corporation located at 1201 N Orange Street Suite #7223, Wilmington, DE, 19801, USA 
              and used by permission. BuyGoods role as retailer does not constitute an endorsement, approval 
              or review of this product or any claim, statement or opinion used in promotion of this product.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-gray-600 text-xs">
            Copyright © {currentYear} AlphaFuel Pro. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
