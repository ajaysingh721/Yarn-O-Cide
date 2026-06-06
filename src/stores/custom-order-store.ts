'use client';

import { create } from 'zustand';
import type { YarnType, CustomColor } from '@/types';

interface CustomOrderState {
  // Wizard step
  currentStep: number;
  totalSteps: number;

  // Step 1: Yarn selection
  yarnType: YarnType | null;

  // Step 2: Colors
  selectedColors: CustomColor[];

  // Step 3: Item details
  itemType: string;
  measurements: Record<string, string>;

  // Step 4: Reference upload
  referenceImages: File[];
  additionalNotes: string;

  // Contact info
  customerName: string;
  customerEmail: string;
  customerPhone: string;

  // Submission state
  isSubmitting: boolean;
  isSubmitted: boolean;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setYarnType: (yarn: YarnType) => void;
  toggleColor: (color: CustomColor) => void;
  setItemType: (type: string) => void;
  setMeasurement: (key: string, value: string) => void;
  addReferenceImage: (file: File) => void;
  removeReferenceImage: (index: number) => void;
  setAdditionalNotes: (notes: string) => void;
  setCustomerInfo: (name: string, email: string, phone: string) => void;
  submit: () => Promise<void>;
  reset: () => void;
}

const initialState = {
  currentStep: 0,
  totalSteps: 5,
  yarnType: null as YarnType | null,
  selectedColors: [] as CustomColor[],
  itemType: '',
  measurements: {} as Record<string, string>,
  referenceImages: [] as File[],
  additionalNotes: '',
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  isSubmitting: false,
  isSubmitted: false,
};

export const useCustomOrderStore = create<CustomOrderState>()((set, get) => ({
  ...initialState,

  setStep: (step) => set({ currentStep: Math.max(0, Math.min(step, get().totalSteps - 1)) }),
  nextStep: () => set({ currentStep: Math.min(get().currentStep + 1, get().totalSteps - 1) }),
  prevStep: () => set({ currentStep: Math.max(get().currentStep - 1, 0) }),

  setYarnType: (yarn) => set({ yarnType: yarn }),

  toggleColor: (color) => {
    const colors = get().selectedColors;
    if (colors.includes(color)) {
      set({ selectedColors: colors.filter(c => c !== color) });
    } else if (colors.length < 4) {
      set({ selectedColors: [...colors, color] });
    }
  },

  setItemType: (type) => set({ itemType: type }),
  setMeasurement: (key, value) => set({ measurements: { ...get().measurements, [key]: value } }),

  addReferenceImage: (file) => {
    if (get().referenceImages.length < 5) {
      set({ referenceImages: [...get().referenceImages, file] });
    }
  },

  removeReferenceImage: (index) => {
    set({ referenceImages: get().referenceImages.filter((_, i) => i !== index) });
  },

  setAdditionalNotes: (notes) => set({ additionalNotes: notes }),

  setCustomerInfo: (name, email, phone) => set({ customerName: name, customerEmail: email, customerPhone: phone }),

  submit: async () => {
    set({ isSubmitting: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    set({ isSubmitting: false, isSubmitted: true });
  },

  reset: () => set(initialState),
}));
