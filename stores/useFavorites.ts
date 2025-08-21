import { create } from 'zustand'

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
}

export const useFavorites = create<FavoritesState>((set) => ({
  favorites: [],
  addFavorite: (movie) =>
    set((state) => {
      if (state.favorites.find((m) => m.id === movie.id)) return state
      return { favorites: [...state.favorites, movie] }
    }),
  removeFavorite: (id) => set((state) => ({
    favorites: state.favorites.filter((m) => m.id !== id),
  })),
}))
