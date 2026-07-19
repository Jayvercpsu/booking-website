import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { pageTransition } from '../utils/animations';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-dark-primary">
      <Navbar />
      <motion.main
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  );
}
