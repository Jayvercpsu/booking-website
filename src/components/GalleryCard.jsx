import { motion } from 'framer-motion';
import { fadeIn } from '../utils/animations';

export default function GalleryCard({ image, index, onClick }) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl cursor-pointer"
      variants={fadeIn('up', index * 0.05)}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.1 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      layout
    >
      <div className="relative overflow-hidden">
        <img
          src={image.src}
          alt={`Gallery ${image.category}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          style={{ minHeight: '200px' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="text-cyan text-sm font-semibold tracking-wider uppercase">
              {image.category}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
