// src/store/useUserStore.ts
import { create } from 'zustand';
import { useAuthStore } from './useAuthStore';

interface User {
  _id: string;
  username: string;
  email: string;
}

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
}

const API_BASE = 'http://localhost:3000/api'; // ← CHANGE TO YOUR MAC IP !!
// For Android emulator: 'http://10.0.2.2:5000/api'
// For iOS simulator sometimes 'http://127.0.0.1:5000/api' works

export const useUserStore = create<UserState>((set) => ({
  users: [],
  loading: false,
  error: null,

  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const { token } = useAuthStore.getState();
      if (!token) throw new Error('No auth token');

      const response = await fetch(`${API_BASE}/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch users');
      }

      set({ users: data, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));