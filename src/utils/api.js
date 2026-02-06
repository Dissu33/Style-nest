const MOCK_DELAY = 800;

// Helper functions for localStorage
const getStorageItem = (key, defaultValue) => {
  const item = localStorage.getItem(key);
  try {
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
};

const setStorageItem = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Seed initial data if not present
if (!localStorage.getItem('mock_users')) {
  setStorageItem('mock_users', []);
}

if (!localStorage.getItem('mock_bookings')) {
  setStorageItem('mock_bookings', []);
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Auth API
export const authAPI = {
  register: async (userData) => {
    await sleep(MOCK_DELAY);
    const users = getStorageItem('mock_users', []);

    if (users.find(u => u.email === userData.email)) {
      throw new Error('User already exists with this email');
    }

    const newUser = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    setStorageItem('mock_users', users);

    const token = 'mock-jwt-token-' + newUser.id;
    return {
      message: 'Registration successful',
      user: newUser,
      token,
    };
  },

  login: async (email, password) => {
    await sleep(MOCK_DELAY);
    const users = getStorageItem('mock_users', []);
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      throw new Error('Invalid email or password');
    }

    const token = 'mock-jwt-token-' + user.id;
    return {
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone
      },
      token,
    };
  },

  loginDemo: async () => {
    await sleep(MOCK_DELAY);
    const demoUser = {
      id: 'demo-123',
      name: 'Demo User',
      email: 'demo@stylenest.com',
      phone: '9876543210'
    };
    return {
      message: 'Demo login successful',
      user: demoUser,
      token: 'mock-jwt-token-demo',
    };
  },

  getCurrentUser: async () => {
    await sleep(MOCK_DELAY);
    const token = localStorage.getItem('token');
    const savedUser = getStorageItem('user', null);

    if (!token || !savedUser) {
      throw new Error('Not authenticated');
    }

    return { user: savedUser };
  },
};

// Bookings API
export const bookingsAPI = {
  create: async (bookingData) => {
    await sleep(MOCK_DELAY);
    const bookings = getStorageItem('mock_bookings', []);

    const newBooking = {
      ...bookingData,
      id: 'BK-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      status: 'confirmed',
      bookingDate: new Date().toISOString(),
    };

    bookings.push(newBooking);
    setStorageItem('mock_bookings', bookings);

    return {
      message: 'Booking created successfully',
      booking: newBooking,
    };
  },

  getAll: async () => {
    await sleep(MOCK_DELAY);
    return getStorageItem('mock_bookings', []);
  },

  getById: async (id) => {
    await sleep(MOCK_DELAY);
    const bookings = getStorageItem('mock_bookings', []);
    const booking = bookings.find(b => b.id === id);
    if (!booking) throw new Error('Booking not found');
    return booking;
  },

  updateStatus: async (id, status) => {
    await sleep(MOCK_DELAY);
    const bookings = getStorageItem('mock_bookings', []);
    const index = bookings.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Booking not found');

    bookings[index].status = status;
    setStorageItem('mock_bookings', bookings);

    return { message: 'Status updated', booking: bookings[index] };
  },
};

export default { authAPI, bookingsAPI };
