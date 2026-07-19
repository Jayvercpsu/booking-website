import { motion } from 'framer-motion';
import { Target, Eye, Heart, Shield, Users, Zap } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import AnimatedCounter from '../components/AnimatedCounter';
import { fadeIn, staggerContainer } from '../utils/animations';
import Carousel3 from '../components/Carousel3';
import { heroCarouselImages, localEventImages } from '../utils/localImages';

const carouselStrip = localEventImages;
const storyImage = heroCarouselImages[0];

const values = [
  { icon: Shield, title: 'Excellence', description: 'We pursue perfection in every pixel and every note, delivering nothing less than extraordinary.' },
  { icon: Heart, title: 'Passion', description: 'Our love for audiovisual arts drives us to create experiences that move and inspire.' },
  { icon: Users, title: 'Partnership', description: 'We work hand-in-hand with clients to bring their unique vision to life.' },
  { icon: Zap, title: 'Innovation', description: 'Staying at the forefront of technology to provide cutting-edge solutions.' },
];

const timeline = [
  { year: '2009', event: 'Founded with a vision to revolutionize event production.' },
  { year: '2012', event: 'Expanded to full-scale AV solutions for major events.' },
  { year: '2015', event: 'Partnered with top venues and production companies.' },
  { year: '2018', event: 'Launched state-of-the-art LED wall inventory.' },
  { year: '2021', event: 'Reached 500+ successful events milestone.' },
  { year: '2024', event: 'Industry leaders in premium audiovisual solutions.' },
];

export default function About() {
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
            About Us
          </motion.p>
          <motion.h1
            className="text-4xl md:text-6xl font-display font-bold text-brand-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <span className="text-gradient">Our</span> Story
          </motion.h1>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Two decades of transforming ordinary venues into extraordinary experiences.
          </motion.p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-premium">

          <motion.div
            className="grid md:grid-cols-2 gap-16 items-center mb-24"
            variants={staggerContainer(0.1)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeIn('right')}>
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden">
                  <img
                    src={storyImage}
                    alt="Virtuoso event setup"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-2xl glass flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-display font-bold text-gradient">15+</div>
                    <div className="text-xs text-gray-400">Years</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeIn('left')}>
              <span className="text-cyan text-sm font-semibold tracking-wider uppercase mb-2 block">Our Journey</span>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-brand-white mb-6">
                From Vision to <span className="text-gradient">Reality</span>
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Virtuoso was born from a simple belief: that every event deserves to be extraordinary. What started as a small AV rental operation has grown into one of the region's most trusted production partners.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                With over 15 years of experience, we've had the privilege of powering some of the most memorable events — from intimate weddings to massive concerts and corporate productions.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our team of experienced technicians, designers, and event professionals work tirelessly to ensure every detail is perfect, every cue is on time, and every moment is magical.
              </p>
            </motion.div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <motion.div variants={fadeIn('right')} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <div className="glass rounded-3xl p-10">
                <Target size={32} className="text-cyan mb-4" />
                <h3 className="text-2xl font-display font-bold text-brand-white mb-4">Our Mission</h3>
                <p className="text-gray-300 leading-relaxed">
                  To provide world-class audiovisual solutions that elevate events and create unforgettable experiences. We are committed to excellence in every aspect of our service, from the quality of our equipment to the professionalism of our team.
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeIn('left')} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <div className="glass rounded-3xl p-10">
                <Eye size={32} className="text-cyan mb-4" />
                <h3 className="text-2xl font-display font-bold text-brand-white mb-4">Our Vision</h3>
                <p className="text-gray-300 leading-relaxed">
                  To be the premier audiovisual solutions provider in the region, known for innovation, reliability, and artistic excellence. We envision a world where every event has the power to inspire and move audiences.
                </p>
              </div>
            </motion.div>
          </div>

          <SectionTitle
            subtitle="Core Values"
            title="What We Stand For"
            align="left"
          />

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
            variants={staggerContainer(0.1)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  className="glass rounded-2xl p-8"
                  variants={fadeIn('up', index * 0.1)}
                >
                  <Icon size={28} className="text-cyan mb-4" />
                  <h4 className="text-lg font-bold text-brand-white mb-2">{value.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
            <AnimatedCounter end={500} suffix="+" label="Projects" />
            <AnimatedCounter end={200} suffix="+" label="Clients" />
            <AnimatedCounter end={1000} suffix="+" label="Events" />
            <AnimatedCounter end={15} suffix="+" label="Years" />
          </div>

          <SectionTitle
            subtitle="Our History"
            title="Company Timeline"
          />

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan via-transparent to-transparent hidden md:block" />
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  variants={fadeIn(index % 2 === 0 ? 'left' : 'right', index * 0.1)}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="glass rounded-2xl p-6 inline-block">
                      <span className="text-cyan font-display text-2xl font-bold">{item.year}</span>
                      <p className="text-gray-300 mt-2">{item.event}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-8 h-8 rounded-full bg-cyan border-4 border-brand-dark z-10 flex-shrink-0" />
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-24">
            <SectionTitle subtitle="Memories" title="Moments in Action" />
            <Carousel3 images={carouselStrip} />
          </div>
        </div>
      </section>
    </div>
  );
}
