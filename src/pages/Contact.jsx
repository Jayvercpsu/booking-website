import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Navigation, ExternalLink, Send, MessageSquare } from 'lucide-react';
import { COMPANY } from '../utils/constants';
import { fadeIn, staggerContainer } from '../utils/animations';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { heroCarouselImages } from '../utils/localImages';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
  { icon: Mail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { icon: MapPin, label: 'Location', value: COMPANY.location },
  { icon: ExternalLink, label: 'Facebook', value: 'virtuosoaudiovisual', href: COMPANY.facebook },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.success('Message sent! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="pt-32">
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCarouselImages[2]} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-brand-dark/60 via-brand-dark/30 to-brand-dark" />
        <div className="absolute bottom-12 left-0 right-0 text-center px-6 z-10">
          <motion.p
            className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-white mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Get In Touch
          </motion.p>
          <motion.h1
            className="text-4xl md:text-6xl font-display font-bold text-brand-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <span className="text-gradient">Contact</span> Us
          </motion.h1>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Have a question or want to discuss your event? We'd love to hear from you.
          </motion.p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-premium">

          <motion.div
            className="grid lg:grid-cols-5 gap-12"
            variants={staggerContainer(0.1)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div className="lg:col-span-2 space-y-6" variants={fadeIn('right')}>
              {contactInfo.map((info) => {
                const Icon = info.icon;
                const content = (
                  <div className="glass rounded-2xl p-6 hover:border-cyan/20 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center shrink-0">
                        <Icon size={22} className="text-cyan" />
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">{info.label}</p>
                        <p className="text-brand-white font-medium">{info.value}</p>
                      </div>
                    </div>
                  </div>
                );

                return info.href ? (
                  <a key={info.label} href={info.href} target="_blank" rel="noopener noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={info.label}>{content}</div>
                );
              })}
            </motion.div>

            <motion.form
              className="lg:col-span-3"
              variants={fadeIn('left')}
              onSubmit={handleSubmit}
            >
              <div className="glass rounded-3xl p-8 md:p-10 space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <MessageSquare size={24} className="text-cyan" />
                  <h3 className="text-xl font-display font-bold text-brand-white">Send us a Message</h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <Input
                    label="Full Name"
                    icon={Mail}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  <Input
                    label="Email Address"
                    icon={Mail}
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <Input
                  label="Phone Number"
                  icon={Phone}
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
                <Input
                  label="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
                <Textarea
                  label="Your Message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
                <Button type="submit" icon={Send} iconPosition="right" size="lg">
                  Send Message
                </Button>
              </div>
            </motion.form>
          </motion.div>

          <motion.div
            className="mt-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-[1100px] mx-auto px-6 md:px-8">
              <div className="glass rounded-[20px] p-6 md:p-8 shadow-2xl shadow-black/30">
                <div className="relative rounded-2xl overflow-hidden h-[300px] sm:h-[350px] md:h-[450px] lg:h-[500px] border border-white/10">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.6359!2d123.9213002!3d10.3369136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a998fc0e699d4f%3A0xcc631baeceef180e!2sEngy+Tech+Building!5e0!3m2!1sen!2sph!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Virtuoso AudioVisual Location"
                  />
                  <div className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-white/10 inset-ring-0" />
                </div>

                <motion.div
                  className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan/20 to-cyan/5 flex items-center justify-center shrink-0 border border-cyan/20 group-hover:scale-110 transition-transform duration-300">
                      <MapPin size={22} className="text-cyan" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-cyan/80">Location</p>
                      <p className="text-base sm:text-lg text-brand-white font-semibold leading-tight">{COMPANY.location}</p>
                    </div>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/${encodeURIComponent(COMPANY.location)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan/10 hover:bg-cyan/20 border border-cyan/20 hover:border-cyan/40 text-cyan text-sm font-medium transition-all duration-300 hover:scale-[1.03] w-fit"
                  >
                    <Navigation size={16} />
                    Get Directions
                  </a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
