import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import Modal from './Modal';
import Button from './Button';
import { useNavigate } from 'react-router-dom';

export default function ServiceModal({ service, isOpen, onClose }) {
  const navigate = useNavigate();
  if (!service) return null;

  const IconComponent = Icons[service.icon];

  const handleBook = () => {
    onClose();
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    navigate('/booking');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={service.title} size="max-w-4xl">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative h-64 md:h-full min-h-[300px] rounded-xl overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 glass rounded-xl p-3">
            {IconComponent && <IconComponent size={32} className="text-cyan" />}
          </div>
        </div>
        <div>
          <span className="text-cyan text-sm font-semibold tracking-wider uppercase mb-2 block">
            {service.subtitle}
          </span>
          <p className="text-gray-300 leading-relaxed mb-6">
            {service.description}
          </p>
          <ul className="space-y-3 mb-8">
            {service.features.map((feature, i) => (
              <motion.li
                key={i}
                className="flex items-center gap-3 text-gray-300"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                  <div className="w-6 h-6 rounded-full bg-cyan/10 flex items-center justify-center flex-shrink-0">
                  <Check size={14} className="text-cyan" />
                </div>
                {feature}
              </motion.li>
            ))}
          </ul>
          <Button onClick={handleBook} icon={ArrowRight} iconPosition="right">
            Book This Service
          </Button>
        </div>
      </div>
    </Modal>
  );
}
