import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight, Volume2, Monitor, Lightbulb, Layers, Star, Quote, MessageSquare } from 'lucide-react';
import { SERVICES } from '../utils/constants';
import { mockReviews } from '../utils/mockData';
import { fadeIn, staggerContainer } from '../utils/animations';
import { useUserAuth } from '../context/UserAuthContext';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import AnimatedCounter from '../components/AnimatedCounter';
import Carousel1 from '../components/Carousel1';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useState } from 'react';
import ServiceModal from '../components/ServiceModal';
import GalleryCard from '../components/GalleryCard';
import Lightbox from '../components/Lightbox';
import ReviewModal from '../components/ReviewModal';
import { featuredGalleryImages, heroCarouselImages, serviceImages } from '../utils/featuredImages';

const heroImages = heroCarouselImages;

const iconMap = {
  Monitor: Monitor,
  Volume2: Volume2,
  Lightbulb: Lightbulb,
  Layers: Layers,
};

function FloatingShape({ delay, size, position, color }) {
  return (
    <motion.div
      className={`absolute ${position} rounded-full opacity-10 pointer-events-none`}
      style={{ width: size, height: size, background: color }}
      animate={{
        y: [0, -30, 0],
        rotate: [0, 180, 360],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 8 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  );
}

function HeroSection() {
  const navigate = useNavigate();
  const { isLoggedIn } = useUserAuth();
  const goToBooking = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    if (!isLoggedIn) {
      navigate('/signup?redirect=/booking');
    } else {
      navigate('/booking');
    }
  };

  const headingLines = [
    { text: 'QUALITY', gradient: false },
    { text: 'YOU HEAR.', gradient: false },
    { text: 'BRILLIANCE', gradient: true },
    { text: 'YOU SEE.', gradient: false },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 hero-zoom">
        <Carousel1 images={heroImages} />
      </div>
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/20 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-b from-black/25 via-transparent to-black/40" />

      <FloatingShape delay={0} size={300} position="top-20 left-10" color="linear-gradient(135deg, #22DCD9, #ECFF05)" />
      <FloatingShape delay={2} size={200} position="top-40 right-20" color="linear-gradient(135deg, #FFAD03, #22DCD9)" />
      <FloatingShape delay={4} size={250} position="bottom-40 left-20" color="linear-gradient(135deg, #22DCD9, transparent)" />

      <div className="relative z-10 w-full pt-16 md:pt-20">
        <div className="px-6 md:pl-[10vw] md:pr-0">
          <div className="max-w-xl lg:max-w-2xl">
            <motion.span
              className="inline-block text-cyan text-sm md:text-base lg:text-lg font-semibold tracking-[0.5em] uppercase mb-6"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
            >
              Virtuoso
            </motion.span>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[0.9] mb-6"
              initial="initial"
              animate="animate"
            >
              <div className="space-y-1">
                {headingLines.map((line, i) => (
                  <motion.span
                    key={i}
                    className={`block ${line.gradient ? 'text-gradient-brilliance' : 'text-brand-white'}`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.18, duration: 0.7, ease: 'easeOut' }}
                  >
                    {line.text}
                  </motion.span>
                ))}
              </div>
            </motion.h1>

            <motion.p
              className="text-gray-200 text-base md:text-lg max-w-xl leading-relaxed mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6, ease: 'easeOut' }}
            >
              Professional AudioVisual Solutions for Events, Concerts, Weddings, Corporate Shows, Festivals and Productions.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6, ease: 'easeOut' }}
            >
              <Button
                size="lg"
                icon={Calendar}
                className="rounded-2xl! shadow-lg shadow-cyan/25 min-w-44"
                onClick={goToBooking}
              >
                Book Now
              </Button>
              <Button
                size="lg"
                variant="secondary"
                icon={ChevronRight}
                iconPosition="right"
                className="min-w-48 border-white/20! hover:border-white/40!"
                onClick={() => navigate('/services')}
              >
                Explore Services
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-cyan"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}

function ServicesPreview() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section className="section-padding relative">
      <div className="container-premium">
        <SectionTitle
          subtitle="What We Offer"
          title="Premium Services"
          description="Comprehensive audiovisual solutions tailored to make your event extraordinary."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer(0.1)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                className="group relative overflow-hidden rounded-2xl border border-brand-border bg-brand-card/50 backdrop-blur-sm cursor-pointer"
                variants={fadeIn('up', index * 0.1)}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedService({
                  ...service,
                  image: serviceImages[service.id] || service.image,
                })}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={serviceImages[service.id] || service.image}
                    alt={service.title}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brand-card via-brand-card/20 to-transparent pointer-events-none" />
                </div>
                <div className="p-6 relative">
                  <div className="absolute -top-10 right-6 w-16 h-16 rounded-2xl glass flex items-center justify-center">
                    {Icon && <Icon size={28} className="text-cyan" />}
                  </div>
                  <h3 className="text-xl font-bold text-brand-white mb-2 mt-2">{service.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-cyan text-sm font-semibold group/link">
                    <span>Learn More</span>
                    <ChevronRight size={16} className="transition-transform group-hover/link:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      <ServiceModal service={selectedService} isOpen={!!selectedService} onClose={() => setSelectedService(null)} />
    </section>
  );
}

function StatsSection() {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-linear-to-b from-brand-dark via-brand-dark2 to-brand-dark" />
      <div className="container-premium relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <AnimatedCounter end={500} suffix="+" label="Projects Completed" />
          <AnimatedCounter end={200} suffix="+" label="Happy Clients" />
          <AnimatedCounter end={1000} suffix="+" label="Events Produced" />
          <AnimatedCounter end={15} suffix="+" label="Years Experience" />
        </div>
      </div>
    </section>
  );
}

function GalleryPreview() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const previewImages = featuredGalleryImages;

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="section-padding relative">
      <div className="container-premium">
        <SectionTitle
          subtitle="Our Work"
          title="Event Gallery"
          description="A glimpse of the extraordinary events we've brought to life."
        />

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {previewImages.map((image, index) => (
            <GalleryCard
              key={index}
              image={image}
              index={index}
              onClick={() => openLightbox(index)}
            />
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Button variant="secondary" onClick={() => navigate('/gallery')}>
            View Full Gallery
          </Button>
        </motion.div>
      </div>

      <Lightbox
        images={previewImages}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setCurrentIndex((prev) => (prev - 1 + previewImages.length) % previewImages.length)}
        onNext={() => setCurrentIndex((prev) => (prev + 1) % previewImages.length)}
      />
    </section>
  );
}

function TestimonialsSection({ reviews, onOpenReviewModal }) {
  const approved = reviews.filter((r) => r.status === 'approved');

  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-linear-to-b from-brand-dark via-brand-dark2/50 to-brand-dark" />
      <div className="container-premium relative">
        <SectionTitle
          subtitle="Testimonials"
          title="What Clients Say"
          description="Hear from the event organizers and clients who trust Virtuoso."
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true, bulletClass: 'swiper-pagination-bullet !bg-cyan/40 !opacity-50', bulletActiveClass: '!bg-cyan !opacity-100' }}
          className="pb-14!"
        >
          {approved.map((review, index) => (
            <SwiperSlide key={review.id}>
              <motion.div
                className="glass rounded-2xl p-8 h-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Quote size={24} className="text-cyan/30 mb-4" />
                <p className="text-gray-300 leading-relaxed mb-6 text-sm">
                  {review.content}
                </p>
                <div className="flex items-center gap-2 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-amber fill-amber" />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan/30 to-lime/30 flex items-center justify-center text-brand-white font-bold text-sm">
                      {review.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                  )}
                  <div>
                    <p className="text-brand-white font-semibold text-sm">{review.name}</p>
                    <p className="text-gray-500 text-xs">
                      {review.role && review.company
                        ? `${review.role}, ${review.company}`
                        : review.eventType}
                    </p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <button
            onClick={onOpenReviewModal}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-cyan hover:text-brand-white hover:border-cyan/30 transition-all font-semibold text-sm"
          >
            <MessageSquare size={18} />
            Write a Review
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  const navigate = useNavigate();
  const { isLoggedIn } = useUserAuth();
  const goToBooking = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    if (!isLoggedIn) {
      navigate('/signup?redirect=/booking');
    } else {
      navigate('/booking');
    }
  };

  return (
    <section className="section-padding relative">
      <div className="container-premium">
        <motion.div
          className="relative overflow-hidden rounded-3xl p-12 md:p-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 bg-linear-to-br from-amber/10 via-brand-card to-cyan/5" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,220,217,0.08),transparent_70%)]" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-brand-white mb-6">
              Ready to Make Your Event{' '}
              <span className="text-gradient">Extraordinary</span>?
            </h2>
            <p className="text-gray-300 text-lg mb-10">
              Let's create something amazing together. Get in touch for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" icon={Calendar} onClick={goToBooking}>
                Book Now
              </Button>
              <Button size="lg" variant="secondary" onClick={() => navigate('/contact')}>
                Contact Us
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  const [reviews, setReviews] = useState(mockReviews);
  const [showReviewModal, setShowReviewModal] = useState(false);

  const handleReviewSubmit = (review) => {
    setReviews((prev) => [review, ...prev]);
  };

  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <StatsSection />
      <GalleryPreview />
      <TestimonialsSection reviews={reviews} onOpenReviewModal={() => setShowReviewModal(true)} />
      <CTASection />
      <ReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        onSubmit={handleReviewSubmit}
      />
    </>
  );
}
