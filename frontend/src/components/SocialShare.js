import { motion } from 'framer-motion';
import { Share2, Facebook, Twitter, Mail, Link, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const AFFILIATE_LINK = "https://mwebaxo.com/11946/25459/7/BIJAYAKUMARBARIK";

export const SocialShare = () => {
  const [copied, setCopied] = useState(false);
  
  const shareText = "Discover the ancient Roman secret to legendary sexual prowess. AlphaFuel Pro - Natural Men's Vitality Formula";
  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(AFFILIATE_LINK);

  const shareLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
      color: '#1877F2'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      color: '#1DA1F2'
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      url: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
      color: '#25D366'
    },
    {
      name: 'Email',
      icon: Mail,
      url: `mailto:?subject=Check out AlphaFuel Pro&body=${encodedText}%0A%0A${encodedUrl}`,
      color: '#EA4335'
    }
  ];

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(AFFILIATE_LINK);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <section className="py-16 bg-[#121212] border-y border-[#27272A]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Share2 className="w-5 h-5 text-[#D4AF37]" />
            <p className="text-white font-semibold">Share This Discovery With Friends</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-6">
            {shareLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-[#1E1E1E] border border-[#27272A] hover:border-[#D4AF37]/50 transition-all duration-300"
                data-testid={`share-${link.name.toLowerCase()}`}
              >
                <link.icon className="w-5 h-5" style={{ color: link.color }} />
                <span className="text-gray-300 text-sm">{link.name}</span>
              </a>
            ))}
          </div>

          {/* Copy Link Button */}
          <button
            onClick={copyToClipboard}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
            data-testid="copy-link-btn"
          >
            <Link className="w-4 h-4" />
            <span className="font-semibold">{copied ? 'Link Copied!' : 'Copy Affiliate Link'}</span>
          </button>

          <p className="text-gray-500 text-xs mt-4">
            Share link: <span className="text-[#D4AF37]">{AFFILIATE_LINK}</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialShare;
