import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useState } from 'react';

const VIDEO_TESTIMONIALS = [
  {
    id: 1,
    video: "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/4x743q5v_Bijaya123.mp4",
    name: "Real Customer Story",
    title: "Life-Changing Results"
  },
  {
    id: 2,
    video: "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/57j6nzoe_bijaya%2013.mp4",
    name: "Verified User",
    title: "My Transformation Journey"
  },
  {
    id: 3,
    video: "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/tagqwsef_Beautiful%201.mp4",
    name: "Happy Customer",
    title: "Our Story"
  },
  {
    id: 4,
    video: "https://customer-assets.emergentagent.com/job_great-noether-3/artifacts/i6c2llud_beautiful%20lady.mp4",
    name: "Partner Testimonial",
    title: "What Partners Say"
  }
];

const VideoCard = ({ video, name, title }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="bg-[#121212] border border-[#27272A] overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-300">
      <div className="relative aspect-video">
        {!isPlaying ? (
          <div 
            className="absolute inset-0 bg-black flex items-center justify-center cursor-pointer group"
            onClick={() => setIsPlaying(true)}
          >
            <div className="w-16 h-16 bg-[#F59E0B] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Play className="w-8 h-8 text-black ml-1" />
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white font-semibold">{name}</p>
              <p className="text-gray-400 text-sm">{title}</p>
            </div>
          </div>
        ) : (
          <video
            src={video}
            controls
            autoPlay
            className="w-full h-full object-cover"
            onEnded={() => setIsPlaying(false)}
          />
        )}
      </div>
    </div>
  );
};

export const VideoTestimonials = () => {
  return (
    <section className="py-20 md:py-32 bg-[#050505] noise-bg relative" id="video-testimonials">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#D4AF37] rounded-full opacity-5 blur-[150px]" />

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
            Watch Real Stories
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6">
            <span className="text-white">Video</span>{' '}
            <span className="text-gold-gradient">Testimonials</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            See and hear directly from men whose lives have been transformed by AlphaFuel Pro.
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {VIDEO_TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <VideoCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;
