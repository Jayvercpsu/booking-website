import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ_DATA } from '../utils/constants';
import SectionTitle from '../components/SectionTitle';
import { heroCarouselImages } from '../utils/localImages';

function AccordionItem({ item, index, isOpen, onClick }) {
  return (
    <motion.div
      className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${
        isOpen ? 'cyan-border cyan-glow' : ''
      }`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <button
        className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span className="text-brand-white font-semibold text-lg pr-4">{item.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-8 h-8 rounded-xl bg-cyan/10 flex items-center justify-center flex-shrink-0"
        >
          <Plus size={18} className="text-cyan" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-6">
              <p className="text-gray-300 leading-relaxed">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="pt-32">
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCarouselImages[1]} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/60 via-brand-dark/30 to-brand-dark" />
        <div className="absolute bottom-12 left-0 right-0 text-center px-6 z-10">
          <motion.p
            className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-white mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            FAQ
          </motion.p>
          <motion.h1
            className="text-4xl md:text-6xl font-display font-bold text-brand-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h1>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Everything you need to know about our services and booking process.
          </motion.p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-premium max-w-3xl">

          <div className="space-y-4">
            {FAQ_DATA.map((item, index) => (
              <AccordionItem
                key={index}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>

          <motion.div
            className="text-center mt-16 glass rounded-3xl p-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-display font-bold text-brand-white mb-2">
              Still Have Questions?
            </h3>
            <p className="text-gray-400 mb-6">
              We are here to help. Reach out to us anytime.
            </p>
            <a
              href="mailto:info@virtuosoaudiovisual.com"
              className="text-cyan hover:text-cyan-light transition-colors font-medium"
            >
              info@virtuosoaudiovisual.com
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
