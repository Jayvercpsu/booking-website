import { createContext, useContext, useReducer, useState } from 'react';

const BookingContext = createContext();

const initialState = {
  customerInfo: {
    name: '',
    email: '',
    phone: '',
  },
  eventInfo: {
    eventName: '',
    eventType: '',
    location: '',
    date: '',
    startTime: '',
    endTime: '',
    expectedGuests: '',
  },
  services: [],
  additionalNotes: '',
  estimatedBudget: '',
};

function bookingReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_CUSTOMER_INFO':
      return { ...state, customerInfo: { ...state.customerInfo, ...action.payload } };
    case 'UPDATE_EVENT_INFO':
      return { ...state, eventInfo: { ...state.eventInfo, ...action.payload } };
    case 'TOGGLE_SERVICE':
      return {
        ...state,
        services: state.services.includes(action.payload)
          ? state.services.filter((s) => s !== action.payload)
          : [...state.services, action.payload],
      };
    case 'UPDATE_NOTES':
      return { ...state, additionalNotes: action.payload };
    case 'UPDATE_BUDGET':
      return { ...state, estimatedBudget: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);
  const [bookingHistory, setBookingHistory] = useState([]);
  const [currentBooking, setCurrentBooking] = useState(null);

  const submitBooking = () => {
    const booking = { ...state, id: Date.now(), submittedAt: new Date().toISOString() };
    setCurrentBooking(booking);
    setBookingHistory((prev) => [booking, ...prev]);
    dispatch({ type: 'RESET' });
    return booking;
  };

  return (
    <BookingContext.Provider
      value={{
        state,
        dispatch,
        bookingHistory,
        currentBooking,
        setCurrentBooking,
        submitBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}
