import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

type Movie = {
  id: number
  title: string
  poster_path: string
  overview: string
}

type FavoritesState = {
  favorites: Movie[]
  addFavorite: (movie: Movie) => void
  removeFavorite: (id: number) => void
  isFavorite: (id: number) => boolean
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (movie) =>
        set((state) => {
          if (state.favorites.find((m) => m.id === movie.id)) return state
          return { favorites: [...state.favorites, movie] }
        }),
      removeFavorite: (id) => set((state) => ({
        favorites: state.favorites.filter((m) => m.id !== id),
      })),
      isFavorite: (id) => get().favorites.some((m) => m.id === id),
    }),
    {
      name: 'favorites-storage',
      storage: createJSONStorage(() => AsyncStorage)
    }
  ))
