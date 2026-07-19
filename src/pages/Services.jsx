import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar, ArrowRight, Monitor, Volume2, Lightbulb, Layers } from 'lucide-react';
import { SERVICES } from '../utils/constants';
import { fadeIn, staggerContainer } from '../utils/animations';
import Button from '../components/Button';
import ServiceModal from '../components/ServiceModal';
import { serviceImages } from '../utils/featuredImages';
import { heroCarouselImages } from '../utils/localImages';

const iconMap = {
  Monitor: Monitor,
  Volume2: Volume2,
  Lightbulb: Lightbulb,
  Layers: Layers,
};

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const navigate = useNavigate();
  const goToBooking = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    navigate('/booking');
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
            Our Expertise
          </motion.p>
          <motion.h1
            className="text-4xl md:text-6xl font-display font-bold text-brand-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            Premium <span className="text-gradient">Services</span>
          </motion.h1>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Comprehensive audiovisual solutions tailored to make your event extraordinary.
          </motion.p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-premium">

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={staggerContainer(0.15)}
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
                  <div className="grid md:grid-cols-2 h-full">
                    <div className="relative h-64 md:h-full overflow-hidden">
                      <img
                        src={serviceImages[service.id] || service.image}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-brand-card/80 via-brand-card/40 to-transparent pointer-events-none" />
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center mb-4">
                        {Icon && <Icon size={28} className="text-cyan" />}
                      </div>
                      <h3 className="text-2xl font-display font-bold text-brand-white mb-2">{service.title}</h3>
                      <span className="text-cyan text-sm font-semibold tracking-wider uppercase mb-3">
                        {service.subtitle}
                      </span>
                      <p className="text-gray-400 text-sm leading-relaxed mb-4">
                        {service.description}
                      </p>
                      <div className="flex items-center gap-2 text-cyan text-sm font-semibold group/link">
                        <span>View Details</span>
                        <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-dark2/50 to-transparent" />
        <div className="container-premium relative text-center">
          <motion.div
            className="glass rounded-3xl p-12 md:p-16 max-w-3xl mx-auto"
            variants={fadeIn('up')}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-white mb-4">
              Not Sure What You Need?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Let our experts help you choose the perfect setup for your event. We'll create a custom package tailored to your needs.
            </p>
            <Button size="lg" icon={Calendar} onClick={goToBooking}>
              Get a Free Quote
            </Button>
          </motion.div>
        </div>
      </section>

      <ServiceModal service={selectedService} isOpen={!!selectedService} onClose={() => setSelectedService(null)} />
    </div>
  );
}
