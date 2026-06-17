import { create } from 'zustand';

interface WizardState {
  step: number;
  originAddress: string;
  destinationAddress: string;
  weight: number;
  hazardousMaterial: boolean;
  validationError: string | null;
  
  // Actions
  setField: (field: 'originAddress' | 'destinationAddress' | 'weight' | 'hazardousMaterial', value: any) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
}

const initialValues = {
  step: 1,
  originAddress: '',
  destinationAddress: '',
  weight: 0,
  hazardousMaterial: false,
  validationError: null,
};

export const useWizardStore = create<WizardState>((set) => ({
  ...initialValues,

  setField: (field, value) => set((state) => ({ 
    [field]: value, 
    validationError: null 
  })),

  nextStep: () => set((state) => {
    if (state.step === 1 && (!state.originAddress || !state.destinationAddress)) {
      return { validationError: 'Origin and Destination node entries are required.' };
    }
    if (state.step === 2 && state.weight <= 0) {
      return { validationError: 'Cargo weight must evaluate greater than 0 kg.' };
    }
    return { step: Math.min(3, state.step + 1), validationError: null };
  }),

  prevStep: () => set((state) => ({ 
    step: Math.max(1, state.step - 1), 
    validationError: null 
  })),

  reset: () => set(initialValues),
}));