import apiService from './api';

export const authService = {
  async login(email, password) {
    const response = await apiService.get('/users');
    const users = response.data;
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const token = btoa(JSON.stringify({ userId: user.id, email: user.email }));
    return { user, token };
  },

  async register(userData) {
    const newUser = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString()
    };

    const response = await apiService.get('/users');
    const existingUser = response.data.find(u => u.email === userData.email);
    
    if (existingUser) {
      throw new Error('User already exists');
    }

    const token = btoa(JSON.stringify({ userId: newUser.id, email: newUser.email }));
    return { user: newUser, token };
  },

  async verifyToken(token) {
    try {
      const decoded = JSON.parse(atob(token));
      const response = await apiService.get(`/users/${decoded.userId}`);
      return response.data;
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
};