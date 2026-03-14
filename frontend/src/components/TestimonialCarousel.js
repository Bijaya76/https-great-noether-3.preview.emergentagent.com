import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../components/ui/carousel';

export const TestimonialCarousel = () => {
  const testimonials = [
    {
      name: "Mark Engelman",
      location: "Buffalo, New York",
      image: "https://images.unsplash.com/photo-1671718648167-6b209c182480?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwzfHxtYW4lMjA1MHMlMjBoZWFkc2hvdCUyMHNtaWxpbmclMjBjb25maWRlbnR8ZW58MHx8fHwxNzczNDc2NzUyfDA&ixlib=rb-4.1.0&q=85",
      text: "I'm ashamed to admit it, but my wife and I hadn't been able to have sex in almost a year and she was on the verge of leaving me. AlphaFuel Pro not only got my erection back, it got my wife back. We've never been happier, and to think all it took were a few natural nutrients. This product is a miracle.",
      highlight: "Got my wife back"
    },
    {
      name: "Robert T.",
      location: "Fort Lauderdale, Florida",
      image: "https://images.unsplash.com/photo-1664101606938-e664f5852fac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwyfHxtYW4lMjA1MHMlMjBoZWFkc2hvdCUyMHNtaWxpbmclMjBjb25maWRlbnR8ZW58MHx8fHwxNzczNDc2NzUyfDA&ixlib=rb-4.1.0&q=85",
      text: "I can hardly believe the change that has happened since taking AlphaFuel Pro. The erection is back, baby, and I didn't even know it was so big! This isn't just your average erection - it's bigger than it's ever been, and that makes my wife's eyes light up with glee. Everyone should be taking this.",
      highlight: "Bigger than ever before"
    },
    {
      name: "David",
      location: "Phoenix, Arizona",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      text: "You literally saved my marriage. My wife and I had been married for 28 years, and for the last 3 years we hadn't had sex even once. After just 2 weeks on your protocol, I'm performing better than I did in my twenties. Last night my wife actually said, 'I forgot how much I missed this.' We're like newlyweds again at 55 years old.",
      highlight: "Like newlyweds at 55"
    },
    {
      name: "James",
      location: "Seattle, Washington",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      text: "I tried everything - ED drugs, testosterone shots, expensive pumps. Nothing worked consistently, and the side effects were awful. Your protocol gave me back my confidence and my sex life. No more planning ahead, no more embarrassing conversations with doctors. Just natural, reliable performance whenever the moment strikes.",
      highlight: "Natural, reliable performance"
    },
    {
      name: "Michael",
      location: "Atlanta, Georgia",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
      text: "My doctor told me ED was just part of getting older and I should accept it. Bullshit. Thanks to your research, I'm 52 and performing like I'm 25. My girlfriend can't believe the transformation. But honestly, the best part isn't even the physical results. It's getting my confidence back. For the first time in years, I feel like a man again.",
      highlight: "Feel like a man again"
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-[#050505] noise-bg relative" id="testimonials">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-[#D4AF37] rounded-full opacity-5 blur-[150px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#D4AF37] text-sm font-bold uppercase tracking-widest mb-4">
            Real Results
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6">
            <span className="text-white">Real Men,</span>{' '}
            <span className="text-gold-gradient">Real Results</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what men across America are saying about their transformation.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/2">
                  <div className="bg-[#121212] border border-[#27272A] p-6 md:p-8 h-full hover:border-[#D4AF37]/50 transition-all duration-300">
                    {/* Quote Icon */}
                    <Quote className="w-10 h-10 text-[#D4AF37]/30 mb-4" />

                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                      ))}
                    </div>

                    {/* Highlight Badge */}
                    <div className="inline-block bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider px-3 py-1 mb-4">
                      {testimonial.highlight}
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-gray-300 leading-relaxed mb-6 text-sm md:text-base">
                      "{testimonial.text}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4 pt-4 border-t border-[#27272A]">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#D4AF37]/30"
                      />
                      <div>
                        <p className="text-white font-semibold">{testimonial.name}</p>
                        <p className="text-gray-500 text-sm">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 bg-[#121212] border-[#27272A] text-white hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37]" />
            <CarouselNext className="hidden md:flex -right-12 bg-[#121212] border-[#27272A] text-white hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37]" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
