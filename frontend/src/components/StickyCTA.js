import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ShoppingCart } from 'lucide-react';

const AFFILIATE_LINK = "https://mwebaxo.com/11946/25459/7/BIJAYAKUMARBARIK";

export const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 15, seconds: 0 });

  // Show sticky bar after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;
      setIsVisible(scrollY > heroHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Countdown timer
  useEffect(() => {
    // Get or set the end time in localStorage
    const getEndTime = () => {
      const stored = localStorage.getItem('alphafuel_offer_end');
      if (stored) {
        const endTime = new Date(stored);
        if (endTime > new Date()) {
          return endTime;
        }
      }
      // Set new end time (midnight tonight or 15 minutes, whichever is sooner for demo)
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(23, 59, 59, 999);
      
      // Use 15 minutes for urgency demo
      const fifteenMin = new Date(now.getTime() + 15 * 60 * 1000);
      const endTime = fifteenMin < midnight ? fifteenMin : midnight;
      
      localStorage.setItem('alphafuel_offer_end', endTime.toISOString());
      return endTime;
    };

    const endTime = getEndTime();

    const timer = setInterval(() => {
      const now = new Date();
      const diff = endTime.getTime() - now.getTime();

      if (diff <= 0) {
        // Reset timer
        localStorage.removeItem('alphafuel_offer_end');
        setTimeLeft({ hours: 0, minutes: 15, seconds: 0 });
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (num) => String(num).padStart(2, '0');

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-[#27272A]"
        >
          <div className="container mx-auto px-4 py-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Timer */}
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#EF4444]" />
                <div className="text-white">
                  <span className="text-gray-400 text-sm mr-2 hidden sm:inline">Offer expires in:</span>
                  <span className="font-mono text-lg font-bold text-[#F59E0B]">
                    {formatTime(timeLeft.hours)}:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
                  </span>
                </div>
              </div>

              {/* Stock Warning */}
              <div className="hidden md:block">
                <span className="text-[#EF4444] text-sm font-semibold animate-pulse">
                  Only 347 bottles left!
                </span>
              </div>

              {/* CTA Button */}
              <a
                href={AFFILIATE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="sticky-cta"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold uppercase tracking-wide text-sm transition-all duration-300"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Order Now</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyCTA;
