# Implementation Plan: User Auth + My Bookings + Admin Users

## Overview
Add static (localStorage-based) user authentication, a "My Bookings" page for logged-in users, and a "Users" management page in the admin panel.

---

## 1. `src/context/UserAuthContext.jsx` — NEW

```jsx
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const UserAuthContext = createContext(null);

const USERS_KEY = 'booking_users';
const CURRENT_USER_KEY = 'booking_current_user';

function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

export function UserAuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(getStoredUsers);

  useEffect(() => {
    const stored = localStorage.getItem(CURRENT_USER_KEY);
    if (stored) {
      try { setCurrentUser(JSON.parse(stored)); } catch { localStorage.removeItem(CURRENT_USER_KEY); }
    }
  }, []);

  const persistUsers = useCallback((updatedUsers) => {
    setUsers(updatedUsers);
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
  }, []);

  const signup = (name, email, password) => {
    const existing = users.find((u) => u.email === email);
    if (existing) return { success: false, error: 'Email already registered' };
    const newUser = { id: Date.now(), name, email, password, createdAt: new Date().toISOString().split('T')[0] };
    const updated = [...users, newUser];
    persistUsers(updated);
    setCurrentUser(newUser);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    return { success: true };
  };

  const login = (email, password) => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { success: false, error: 'Invalid email or password' };
    setCurrentUser(found);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(found));
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  };

  return (
    <UserAuthContext.Provider value={{ currentUser, isLoggedIn: !!currentUser, users, signup, login, logout }}>
      {children}
    </UserAuthContext.Provider>
  );
}

export function useUserAuth() {
  const context = useContext(UserAuthContext);
  if (!context) throw new Error('useUserAuth must be used within UserAuthProvider');
  return context;
}
```

---

## 2. `src/pages/user/Login.jsx` — NEW

- Simple centered card layout matching site style
- Email + password fields (using existing Input component)
- "Login" button that calls `login()` from UserAuthContext
- On success → redirect to `/my-bookings` (or `?redirect=` param)
- Link to `/signup`
- Show error toast on failure

## 3. `src/pages/user/SignUp.jsx` — NEW

- Name + email + password + confirm password fields
- Basic validation (passwords match, required fields)
- Calls `signup()` on submit
- On success → redirect to `/my-bookings`
- Link to `/login`

## 4. `src/pages/user/MyBookings.jsx` — NEW

- Reads bookings from `localStorage` keyed by `booking_user_bookings`
- Filters bookings by `currentUser.email`
- Displays in a list/card layout with:
  - Event name, date, status badge, amount, services
- Each booking has:
  - **Edit button** → opens a modal/drawer with pre-filled form to update event info
  - **Cancel button** → confirm modal → marks booking status as `cancelled`
- Empty state: "No bookings yet. Book now!"

## 5. `src/pages/admin/Users.jsx` — NEW

- Uses existing `DataTable` component
- Columns: Name, Email, Registered Date, Bookings Count
- Reads users from `UserAuthContext` (passed via prop or reads localStorage directly)
- Search, sort, paginate via DataTable built-in features

## 6. Modify `src/layouts/Navbar.jsx`

- Import `useUserAuth`
- **If not logged in**: Show "Login" and "Sign Up" buttons next to "Book Now"
- **If logged in**: Show user name, "My Bookings" link, and "Logout" button
- mobile menu also updated with same links

## 7. Modify `src/pages/Home.jsx`

- Import `useUserAuth` and `useNavigate`
- In `goToBooking()`: if not `isLoggedIn`, navigate to `/login?redirect=/booking` instead of `/booking`
- Same for all 3 "Book Now" buttons (Hero, CTA sections)

## 8. Modify `src/routes/index.jsx`

Add lazy imports:
```jsx
const UserLogin = lazy(() => import('../pages/user/Login'));
const UserSignUp = lazy(() => import('../pages/user/SignUp'));
const MyBookings = lazy(() => import('../pages/user/MyBookings'));
const AdminUsers = lazy(() => import('../pages/admin/Users'));
```

Add routes:
```jsx
// Public routes (inside MainLayout)
<Route path="/login" element={<UserLogin />} />
<Route path="/signup" element={<UserSignUp />} />
<Route path="/my-bookings" element={
  <UserProtectedRoute><MyBookings /></UserProtectedRoute>
} />
```

Create `UserProtectedRoute` component (similar to ProtectedRoute but checks `useUserAuth().isLoggedIn` and redirects to `/login`).

Also protect `/booking` with `UserProtectedRoute`.

## 9. Modify `src/components/admin/AdminSidebar.jsx`

Add after Messages or at a suitable position:
```jsx
{ path: '/admin/users', label: 'Users', icon: UserCheck },
```
Import `UserCheck` from lucide-react.

## 10. Modify `src/pages/admin/Dashboard.jsx`

- Read number of registered users from UserAuthContext (or localStorage directly if context not available in admin)
- Add a 5th stats card "Registered Users" or replace one of the existing ones

## 11. Modify `src/App.jsx`

Wrap with `UserAuthProvider` (inside `AuthProvider` but outside `BookingProvider`):
```jsx
<UserAuthProvider>
  <BookingProvider>
    ...
  </BookingProvider>
</UserAuthProvider>
```

## 12. Update `src/utils/mockData.js`

Add mock users for testing:
```js
export const mockUsers = [
  { id: 1, name: 'Juan Dela Cruz', email: 'juan@email.com', password: 'password123', createdAt: '2025-11-01' },
  { id: 2, name: 'Maria Santos', email: 'maria@email.com', password: 'password123', createdAt: '2025-11-05' },
  { id: 3, name: 'Pedro Gonzales', email: 'pedro@email.com', password: 'password123', createdAt: '2025-11-10' },
];
```

In UserAuthContext, seed these mock users on first load if localStorage is empty.

---

## File Change Summary

| Action | File |
|--------|------|
| CREATE | `src/context/UserAuthContext.jsx` |
| CREATE | `src/pages/user/Login.jsx` |
| CREATE | `src/pages/user/SignUp.jsx` |
| CREATE | `src/pages/user/MyBookings.jsx` |
| CREATE | `src/pages/admin/Users.jsx` |
| MODIFY | `src/layouts/Navbar.jsx` |
| MODIFY | `src/pages/Home.jsx` |
| MODIFY | `src/routes/index.jsx` |
| MODIFY | `src/components/admin/AdminSidebar.jsx` |
| MODIFY | `src/pages/admin/Dashboard.jsx` |
| MODIFY | `src/App.jsx` |
| MODIFY | `src/utils/mockData.js` |
| MODIFY (or new) | `src/components/UserProtectedRoute.jsx` |
