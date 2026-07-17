import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Medicine = {
  id: string;
  name: string;
  strength: string;
  dosage: string;
  instructions: string;
  imageUrl?: string;
  color?: string;
  times: string[];
};

type MedicineState = {
  medicines: Medicine[];
  addMedicine: (med: Medicine) => void;
  updateMedicine: (id: string, med: Partial<Medicine>) => void;
  removeMedicine: (id: string) => void;
  setMedicines: (meds: Medicine[]) => void;
};

export const useMedicineStore = create<MedicineState>()(
  persist(
    (set) => ({
      medicines: [],
      addMedicine: (med) => set((state) => ({ medicines: [...state.medicines, med] })),
      updateMedicine: (id, medUpdate) => 
        set((state) => ({
          medicines: state.medicines.map((m) => (m.id === id ? { ...m, ...medUpdate } : m)),
        })),
      removeMedicine: (id) => 
        set((state) => ({ medicines: state.medicines.filter((m) => m.id !== id) })),
      setMedicines: (meds) => set({ medicines: meds }),
    }),
    {
      name: 'aura-medicine-storage',
    }
  )
);
