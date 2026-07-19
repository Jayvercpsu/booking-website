import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User, Mail, Phone, Calendar, Clock, MapPin, Users, FileText,
  DollarSign, Monitor, Volume2, Lightbulb, Layers, ArrowRight,
  CheckCircle, ArrowLeft, ExternalLink, House
} from 'lucide-react';
import { COMPANY, EVENT_TYPES, SERVICES } from '../utils/constants';
import { fadeIn, staggerContainer } from '../utils/animations';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Select from '../components/Select';
import Checkbox from '../components/Checkbox';
import { useBooking } from '../context/BookingContext';
import { useUserAuth } from '../context/UserAuthContext';
import toast from 'react-hot-toast';

const serviceList = SERVICES.map((s) => ({
  id: s.id,
  label: s.title,
  icon: s.icon === 'Monitor' ? Monitor : s.icon === 'Volume2' ? Volume2 : s.icon === 'Lightbulb' ? Lightbulb : Layers,
}));

export default function Booking() {
  const navigate = useNavigate();
  const { state, dispatch, submitBooking } = useBooking();
  const { addBooking } = useUserAuth();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    const newErrors = {};
    if (!state.customerInfo.name.trim()) newErrors.name = 'Name is required';
    if (!state.customerInfo.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(state.customerInfo.email)) newErrors.email = 'Invalid email';
    if (!state.customerInfo.phone.trim()) newErrors.phone = 'Phone is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!state.eventInfo.eventName.trim()) newErrors.eventName = 'Event name is required';
    if (!state.eventInfo.eventType) newErrors.eventType = 'Event type is required';
    if (!state.eventInfo.location.trim()) newErrors.location = 'Location is required';
    if (!state.eventInfo.date) newErrors.date = 'Date is required';
    if (!state.eventInfo.startTime) newErrors.startTime = 'Start time is required';
    if (!state.eventInfo.endTime) newErrors.endTime = 'End time is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) { setStep(2); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (step === 2 && validateStep2()) { setStep(3); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (step === 3) {
      if (state.services.length === 0) {
        toast.error('Please select at least one service');
        return;
      }
      setStep(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = () => {
    if (state.services.length === 0) {
      toast.error('Please select at least one service');
      return;
    }
    const booking = submitBooking();
    addBooking(booking);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookAnother = () => {
    setSubmitted(false);
    setStep(1);
  };

  const stepVariants = {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
  };

  return (
    <div className="pt-32">
      <section className="section-padding">
        <div className="container-premium max-w-4xl">
          <SectionTitle
            subtitle="Book Now"
            title="Reserve Your Equipment"
            description="Fill out the form below and we'll get back to you within 24 hours with a customized quote."
          />

          {submitted ? (
            <motion.div
              className="glass rounded-3xl p-8 md:p-12 text-center overflow-hidden relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            >
              <motion.div
                className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              />
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan to-lime mx-auto mb-6 flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
              >
                <motion.svg
                  width="42"
                  height="42"
                  viewBox="0 0 42 42"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M11 21.5L18.2 28.5L31.5 14"
                    stroke="#15030F"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.45, duration: 0.45, ease: 'easeOut' }}
                  />
                </motion.svg>
              </motion.div>

              <motion.h3
                className="text-2xl md:text-3xl font-display font-bold text-brand-white mb-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Done Booking!
              </motion.h3>

              <motion.p
                className="text-gray-400 mb-2 max-w-md mx-auto"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Your reservation is complete. We received your details and will contact you soon.
              </motion.p>
              <motion.p
                className="text-gray-400 text-sm mb-8 max-w-md mx-auto"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
              >
                Need to cancel or modify? Reply to your confirmation email{' '}
                <a href={`mailto:${COMPANY.email}`} className="text-cyan hover:underline inline-flex items-center gap-1">
                  <Mail size={14} /> {COMPANY.email}
                </a>{' '}
                or message us on{' '}
                <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" className="text-cyan hover:underline inline-flex items-center gap-1">
                  <ExternalLink size={14} /> Facebook Messenger
                </a>.
              </motion.p>

              <motion.div
                className="flex gap-4 justify-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Button variant="secondary" icon={House} onClick={() => navigate('/')}>
                  Back to Home
                </Button>
                <Button onClick={handleBookAnother}>
                  Book Another
                </Button>
              </motion.div>
            </motion.div>
          ) : (
            <>
              <div className="flex items-center justify-center gap-2 mb-12">
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className="flex items-center">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      step >= s ? 'bg-cyan text-brand-dark' : 'glass text-gray-500'
                    }`}>
                      {step > s ? <CheckCircle size={18} /> : s}
                    </div>
                    {s < 4 && (
                      <div className={`w-12 md:w-20 h-1 mx-1 rounded transition-all duration-300 ${
                        step > s ? 'bg-cyan' : 'bg-brand-border'
                      }`} />
                    )}
                  </div>
                ))}
              </div>

              <div className="glass rounded-3xl p-8 md:p-12">
                <motion.div
                  key={step}
                  variants={stepVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  {step === 1 && (
                    <motion.div variants={staggerContainer(0.05)} initial="initial" animate="animate">
                      <h3 className="text-2xl font-display font-bold text-brand-white mb-8 flex items-center gap-3">
                        <User size={24} className="text-cyan" />
                        Customer Information
                      </h3>
                      <div className="space-y-6">
                          <Input
                            label="Full Name"
                            icon={User}
                            value={state.customerInfo.name}
                            onChange={(e) => dispatch({ type: 'UPDATE_CUSTOMER_INFO', payload: { name: e.target.value } })}
                            error={errors.name}
                          />
                          <Input
                            label="Email Address"
                            icon={Mail}
                            type="email"
                            value={state.customerInfo.email}
                            onChange={(e) => dispatch({ type: 'UPDATE_CUSTOMER_INFO', payload: { email: e.target.value } })}
                            error={errors.email}
                          />
                          <Input
                            label="Phone Number"
                            icon={Phone}
                            type="tel"
                            value={state.customerInfo.phone}
                            onChange={(e) => dispatch({ type: 'UPDATE_CUSTOMER_INFO', payload: { phone: e.target.value } })}
                            error={errors.phone}
                          />
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div variants={staggerContainer(0.05)} initial="initial" animate="animate">
                        <h3 className="text-2xl font-display font-bold text-brand-white mb-8 flex items-center gap-3">
                          <FileText size={24} className="text-cyan" />
                          Event Information
                        </h3>
                        <div className="space-y-6">
                          <Input
                            label="Event Name"
                            icon={FileText}
                            value={state.eventInfo.eventName}
                            onChange={(e) => dispatch({ type: 'UPDATE_EVENT_INFO', payload: { eventName: e.target.value } })}
                            error={errors.eventName}
                          />
                          <Select
                            label="Event Type"
                            icon={FileText}
                            options={EVENT_TYPES}
                            value={state.eventInfo.eventType}
                            onChange={(e) => dispatch({ type: 'UPDATE_EVENT_INFO', payload: { eventType: e.target.value } })}
                            error={errors.eventType}
                          />
                          <Input
                            label="Event Location"
                            icon={MapPin}
                            value={state.eventInfo.location}
                            onChange={(e) => dispatch({ type: 'UPDATE_EVENT_INFO', payload: { location: e.target.value } })}
                            error={errors.location}
                          />
                          <div className="grid sm:grid-cols-3 gap-6">
                            <Input
                              label="Event Date"
                              icon={Calendar}
                              type="date"
                              value={state.eventInfo.date}
                              onChange={(e) => dispatch({ type: 'UPDATE_EVENT_INFO', payload: { date: e.target.value } })}
                              error={errors.date}
                            />
                            <Input
                              label="Start Time"
                              icon={Clock}
                              type="time"
                              value={state.eventInfo.startTime}
                              onChange={(e) => dispatch({ type: 'UPDATE_EVENT_INFO', payload: { startTime: e.target.value } })}
                              error={errors.startTime}
                            />
                            <Input
                              label="End Time"
                              icon={Clock}
                              type="time"
                              value={state.eventInfo.endTime}
                              onChange={(e) => dispatch({ type: 'UPDATE_EVENT_INFO', payload: { endTime: e.target.value } })}
                              error={errors.endTime}
                            />
                          </div>
                          <Input
                            label="Expected Guests"
                            icon={Users}
                            type="number"
                            value={state.eventInfo.expectedGuests}
                            onChange={(e) => dispatch({ type: 'UPDATE_EVENT_INFO', payload: { expectedGuests: e.target.value } })}
                          />
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div variants={staggerContainer(0.05)} initial="initial" animate="animate">
                        <h3 className="text-2xl font-display font-bold text-brand-white mb-8 flex items-center gap-3">
                          <Monitor size={24} className="text-cyan" />
                          Select Services
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {serviceList.map((service) => (
                            <Checkbox
                              key={service.id}
                              label={service.label}
                              icon={service.icon}
                              checked={state.services.includes(service.id)}
                              onChange={() => dispatch({ type: 'TOGGLE_SERVICE', payload: service.id })}
                            />
                          ))}
                        </div>
                        <div className="mt-8 space-y-6">
                          <Textarea
                            label="Additional Notes"
                            icon={FileText}
                            value={state.additionalNotes}
                            onChange={(e) => dispatch({ type: 'UPDATE_NOTES', payload: e.target.value })}
                          />
                          <Input
                            label="Estimated Budget"
                            icon={DollarSign}
                            type="text"
                            placeholder="e.g. PHP 50,000 - PHP 100,000"
                            value={state.estimatedBudget}
                            onChange={(e) => dispatch({ type: 'UPDATE_BUDGET', payload: e.target.value })}
                          />
                        </div>
                      </motion.div>
                    )}

                    {step === 4 && (
                      <motion.div variants={staggerContainer(0.05)} initial="initial" animate="animate">
                        <h3 className="text-2xl font-display font-bold text-brand-white mb-8 flex items-center gap-3">
                          <CheckCircle size={24} className="text-cyan" />
                          Review Your Booking
                        </h3>

                        <div className="space-y-6">
                          <div className="glass rounded-2xl p-6">
                            <h4 className="text-cyan text-sm font-semibold tracking-wider uppercase mb-4">Customer Information</h4>
                            <div className="space-y-2">
                              <p className="text-brand-white"><span className="text-gray-400">Name:</span> {state.customerInfo.name}</p>
                              <p className="text-brand-white"><span className="text-gray-400">Email:</span> {state.customerInfo.email}</p>
                              <p className="text-brand-white"><span className="text-gray-400">Phone:</span> {state.customerInfo.phone}</p>
                            </div>
                          </div>

                          <div className="glass rounded-2xl p-6">
                            <h4 className="text-cyan text-sm font-semibold tracking-wider uppercase mb-4">Event Information</h4>
                            <div className="space-y-2">
                              <p className="text-brand-white"><span className="text-gray-400">Event:</span> {state.eventInfo.eventName}</p>
                              <p className="text-brand-white"><span className="text-gray-400">Type:</span> {state.eventInfo.eventType}</p>
                              <p className="text-brand-white"><span className="text-gray-400">Location:</span> {state.eventInfo.location}</p>
                              <p className="text-brand-white"><span className="text-gray-400">Date:</span> {state.eventInfo.date}</p>
                              <p className="text-brand-white"><span className="text-gray-400">Time:</span> {state.eventInfo.startTime} - {state.eventInfo.endTime}</p>
                              <p className="text-brand-white"><span className="text-gray-400">Guests:</span> {state.eventInfo.expectedGuests || 'N/A'}</p>
                            </div>
                          </div>

                          <div className="glass rounded-2xl p-6">
                            <h4 className="text-cyan text-sm font-semibold tracking-wider uppercase mb-4">Selected Services</h4>
                            <div className="flex flex-wrap gap-2">
                              {state.services.length > 0 ? state.services.map((s) => (
                                <span key={s} className="px-4 py-2 rounded-xl bg-cyan/10 text-cyan text-sm font-medium">
                                  {SERVICES.find((svc) => svc.id === s)?.title || s}
                                </span>
                              )) : <span className="text-gray-400">No services selected</span>}
                            </div>
                          </div>

                          {(state.additionalNotes || state.estimatedBudget) && (
                            <div className="glass rounded-2xl p-6">
                              <h4 className="text-cyan text-sm font-semibold tracking-wider uppercase mb-4">Additional Details</h4>
                              {state.additionalNotes && <p className="text-gray-300 mb-2"><span className="text-gray-400">Notes:</span> {state.additionalNotes}</p>}
                              {state.estimatedBudget && <p className="text-gray-300"><span className="text-gray-400">Budget:</span> {state.estimatedBudget}</p>}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>

                  <div className="flex justify-between mt-10">
                    {step > 1 ? (
                      <Button variant="ghost" onClick={() => { setStep(step - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                        <ArrowLeft size={16} className="mr-2" />
                        Back
                      </Button>
                    ) : <div />}
                    {step < 4 ? (
                      <Button onClick={handleNext} icon={ArrowRight} iconPosition="right">
                        Continue
                      </Button>
                    ) : (
                      <Button onClick={handleSubmit} icon={CheckCircle} iconPosition="right">
                        Submit Booking
                      </Button>
                    )}
                  </div>
                </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
