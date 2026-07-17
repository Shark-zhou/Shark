import { create } from 'zustand'

export interface PetState {
  hunger: number
  happiness: number
  energy: number
  isEating: boolean
  isPlaying: boolean
  isSleeping: boolean
  message: string
  feed: () => void
  play: () => void
  sleep: () => void
  pet: () => void
  updateStats: () => void
  clearMessage: () => void
}

export const usePetStore = create<PetState>((set) => ({
  hunger: 50,
  happiness: 50,
  energy: 50,
  isEating: false,
  isPlaying: false,
  isSleeping: false,
  message: '',

  feed: () => set((state) => ({
    hunger: Math.min(100, state.hunger + 20),
    isEating: true,
    message: '好吃！谢谢主人~',
  })),

  play: () => set((state) => ({
    happiness: Math.min(100, state.happiness + 15),
    energy: Math.max(0, state.energy - 10),
    hunger: Math.max(0, state.hunger - 5),
    isPlaying: true,
    message: '好开心！陪我玩~',
  })),

  sleep: () => set((state) => ({
    energy: Math.min(100, state.energy + 30),
    isSleeping: true,
    message: '呼呼~ 睡个好觉...',
  })),

  pet: () => set((state) => ({
    happiness: Math.min(100, state.happiness + 10),
    message: '好舒服呀~ ❤️',
  })),

  updateStats: () => set((state) => ({
    hunger: Math.max(0, state.hunger - 1),
    happiness: Math.max(0, state.happiness - 0.5),
    energy: Math.min(100, state.energy + 0.3),
    isEating: false,
    isPlaying: false,
    isSleeping: false,
  })),

  clearMessage: () => set({ message: '' }),
}))