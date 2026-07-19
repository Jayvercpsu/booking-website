import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { mockUsers } from '../utils/mockData';

const UserAuthContext = createContext(null);

const USERS_KEY = 'booking_users';
const CURRENT_USER_KEY = 'booking_current_user';
const BOOKINGS_KEY = 'booking_user_bookings';

function getStoredUsers() {
  try {
    const stored = localStorage.getItem(USERS_KEY);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(USERS_KEY, JSON.stringify(mockUsers));
    return mockUsers;
  } catch {
    return mockUsers;
  }
}

function getStoredBookings() {
  try {
    return JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || [];
  } catch {
    return [];
  }
}

export function UserAuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(getStoredUsers);
  const [userBookings, setUserBookings] = useState(getStoredBookings);

  useEffect(() => {
    const stored = localStorage.getItem(CURRENT_USER_KEY);
    if (stored) {
      try {
        setCurrentUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem(CURRENT_USER_KEY);
      }
    }
  }, []);

  const persistUsers = useCallback((updatedUsers) => {
    setUsers(updatedUsers);
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
  }, []);

  const signup = (username, name, email, password) => {
    const existing = users.find((u) => u.username === username);
    if (existing) return { success: false, error: 'Username already taken' };
    const existingEmail = users.find((u) => u.email === email);
    if (existingEmail) return { success: false, error: 'Email already registered' };
    const newUser = {
      id: Date.now(),
      username,
      name,
      email,
      password,
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updated = [...users, newUser];
    persistUsers(updated);
    setCurrentUser(newUser);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    return { success: true };
  };

  const login = (username, password) => {
    const found = users.find((u) => u.username === username && u.password === password);
    if (!found) return { success: false, error: 'Invalid username or password' };
    setCurrentUser(found);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(found));
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  };

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: Date.now(),
      userEmail: currentUser?.email,
      username: currentUser?.username,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updated = [newBooking, ...userBookings];
    setUserBookings(updated);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
    return newBooking;
  };

  const updateBooking = (bookingId, updates) => {
    const updated = userBookings.map((b) =>
      b.id === bookingId ? { ...b, ...updates } : b
    );
    setUserBookings(updated);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
  };

  const cancelBooking = (bookingId) => {
    const updated = userBookings.map((b) =>
      b.id === bookingId ? { ...b, status: 'cancelled' } : b
    );
    setUserBookings(updated);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
  };

  const getUserBookings = () => {
    if (!currentUser) return [];
    return userBookings.filter((b) => b.userEmail === currentUser.email || b.username === currentUser.username);
  };

  return (
    <UserAuthContext.Provider
      value={{
        currentUser,
        isLoggedIn: !!currentUser,
        users,
        userBookings,
        signup,
        login,
        logout,
        addBooking,
        updateBooking,
        cancelBooking,
        getUserBookings,
      }}
    >
      {children}
    </UserAuthContext.Provider>
  );
}

export function useUserAuth() {
  const context = useContext(UserAuthContext);
  if (!context) throw new Error('useUserAuth must be used within UserAuthProvider');
  return context;
}
