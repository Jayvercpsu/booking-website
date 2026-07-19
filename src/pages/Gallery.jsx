import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { GALLERY_IMAGES } from '../utils/constants';
import { fadeIn } from '../utils/animations';
import SectionTitle from '../components/SectionTitle';
import GalleryCard from '../components/GalleryCard';
import Lightbox from '../components/Lightbox';
import { heroCarouselImages, localGalleryImages } from '../utils/localImages';

const allImages = [
  ...localGalleryImages,
  ...GALLERY_IMAGES,
];

const categories = ['All', ...new Set(allImages.map((img) => img.category))];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages = useMemo(
    () =>
      activeFilter === 'All'
        ? allImages
        : allImages.filter((img) => img.category === activeFilter),
    [activeFilter]
  );

  const openLightbox = (index) => {
    const globalIndex = allImages.indexOf(filteredImages[index]);
    setCurrentIndex(globalIndex);
    setLightboxOpen(true);
  };

  return (
    <div className="pt-32">
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCarouselImages[0]} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/60 via-brand-dark/30 to-brand-dark" />
        <div className="absolute bottom-12 left-0 right-0 text-center px-6 z-10">
          <motion.p
            className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-white mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Our Portfolio
          </motion.p>
          <motion.h1
            className="text-4xl md:text-6xl font-display font-bold text-brand-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            Event <span className="text-gradient">Gallery</span>
          </motion.h1>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Browse through our collection of memorable events and productions.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-premium">

          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-cyan text-brand-dark'
                    : 'glass text-gray-400 hover:text-brand-white hover:border-white/20'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filteredImages.map((image, index) => (
              <GalleryCard
                key={`${image.src}-${index}`}
                image={image}
                index={index}
                onClick={() => openLightbox(index)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <Lightbox
        images={allImages}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length)}
        onNext={() => setCurrentIndex((prev) => (prev + 1) % allImages.length)}
      />
    </div>
  );
}
