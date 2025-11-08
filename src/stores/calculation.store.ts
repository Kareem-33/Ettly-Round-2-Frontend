import { create } from 'zustand';
import axiosInstance from '../utils/axios';
import toast from 'react-hot-toast';

export interface ICalculationNode {
  _id: string;
  user: {
    _id: string;
    username: string;
  };
  parentId: {
    _id: string;
    value: number;
  } | null;
  operation: string | null;
  rightNumber: number | null;
  value: number;
  createdAt: string;
  updatedAt: string;
  children?: ICalculationNode[];
}

const buildCalculationTree = (calculations: ICalculationNode[]): ICalculationNode[] => {
  const map: Record<string, ICalculationNode> = {};

  // normalize keys to strings and create nodes with children arrays
  calculations.forEach(calc => {
    const id = String(calc._id);
    map[id] = { ...calc, children: [] };
  });

  const roots: ICalculationNode[] = [];

  calculations.forEach(calc => {
    const id = String(calc._id);
    const parentId = calc.parentId ? String((calc.parentId as any)._id) : null;

    if (parentId && map[parentId]) {
      map[parentId].children!.push(map[id]);
    } else {
      roots.push(map[id]);
    }
  });

  // sort children oldest -> newest
  Object.values(map).forEach(node => {
    node.children?.sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  });

  // sort roots newest -> oldest (keep recent first)
  roots.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return roots;
};

interface CalculationState {
  tree: ICalculationNode[];
  loading: boolean;
  error: string | null;

  getCalculations: () => Promise<void>;
  createCalculation: (value: number) => Promise<void>;
  replyToCalculation: (parentId: string, operation: string, rightNumber: number) => Promise<void>;
}

const useCalculationStore = create<CalculationState>((set, get) => ({
  tree: [],
  loading: false,
  error: null,

  getCalculations: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await axiosInstance.get('/calculation');
      const nestedTree = buildCalculationTree(data.data);
      set({ tree: nestedTree });
    } catch (error: any) {
      set({ error: 'Fetching failed' });
      toast.error(error.response?.data?.message || 'Fetching failed');
    } finally {
      set({ loading: false });
    }
  },

  createCalculation: async (value: number) => {
    try {
      await axiosInstance.post('/calculation', { value });
      await get().getCalculations();
      toast.success('Calculation created successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Creation failed');
    }
  },

  replyToCalculation: async (parentId: string, operation: string, rightNumber: number) => {
    try {
      await axiosInstance.post(`/calculation/${parentId}/reply`, { operation, rightNumber });
      await get().getCalculations();
      toast.success('Reply posted successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Reply failed');
    }
  }
}));

export default useCalculationStore;
