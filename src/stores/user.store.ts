import {create} from 'zustand'
import axiosInstance from '../utils/axios'
import toast from 'react-hot-toast'

export interface IUser {
  username: string
  email: string
  password: string
}

interface UserState {
  user: IUser | null,
  loading: boolean,
  error: string | null,

  register: (userData: IUser) => Promise<void>,
  login: (credentials: { email: string; password: string }) => Promise<void>,
  logout: () => Promise<void>,
  getProfile: () => Promise<void>,
}

const useUserStore = create<UserState>((set) => ({
  user: null,
  loading: false,
  error: null,

  register: async (userData: IUser) => {
    set({ loading: true, error: null });
    try {
      const { data } = await axiosInstance.post('/user/register', userData);
      set({ user: data.data, loading: false });
      toast.success("Registration successful");
    } catch (error) {
      set({ error: 'Registration failed', loading: false });
    }
  },

  login: async (credentials: { email: string; password: string }) => {
    set({ loading: true, error: null });
    try {
      const { data } = await axiosInstance.post('/user/login', credentials);
      set({ user: data.data, loading: false });
      toast.success("Login successful");
    } catch (error: any) {
      set({ error: error.response.data.message, loading: false });
      toast.error(error.response.data.message);
    }
  },

  logout: async () => {
    set({ loading: true, error: null });
    try {
      await axiosInstance.post('/user/logout');
      set({ user: null, loading: false });
    } catch (error) {
      set({ error: 'Logout failed', loading: false });
    }
  },

  getProfile: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await axiosInstance.get('/user/profile');
      set({ user: data.data, loading: false });
    } catch (error) {
      set({ error: 'Fetching profile failed', loading: false });
    }
  }

}));

export default useUserStore;