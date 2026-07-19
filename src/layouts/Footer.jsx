import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, MapPin, ExternalLink, Send } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../utils/constants';
import { useState } from 'react';
import toast from 'react-hot-toast';
import logo from '../assets/images/logo.jpg';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('Subscribed to newsletter!');
      setEmail('');
    }
  };

  return (
    <footer className="relative border-t border-white/5 bg-brand-dark2">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-brand-dark/50 to-brand-dark pointer-events-none" />

      <div className="relative container-premium px-6 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logo}
                alt="Virtuoso"
                className="w-14 h-14 rounded-xl object-cover"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium audiovisual solutions for world-class events. Transforming venues into extraordinary experiences.
            </p>
            <div className="flex gap-3">
              <a
                href={COMPANY.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-cyan hover:border-cyan/30 transition-all duration-300"
                aria-label="Facebook"
              >
                <ExternalLink size={18} />
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-cyan hover:border-cyan/30 transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-brand-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-cyan transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-brand-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {['LED Wall Rental', 'Sound Systems', 'Lighting & Effects', 'Stage & Trusses'].map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-gray-400 hover:text-cyan transition-colors duration-300 text-sm">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-brand-white font-semibold mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Stay updated with our latest offers and events.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full bg-brand-dark3 border border-brand-border rounded-xl px-4 py-3 text-brand-white text-sm focus:outline-none focus:border-cyan/50 transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                className="p-3 rounded-xl bg-cyan text-brand-dark hover:bg-cyan-light transition-colors"
                aria-label="Subscribe"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <MapPin size={14} />
            {COMPANY.location}
          </div>
          <p className="text-gray-500 text-sm text-center">
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
