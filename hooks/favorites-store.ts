import type { Book } from '@/types/book';
import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

const FAVORITES_KEY = 'book_favorites';

export const [FavoritesProvider, useFavorites] = createContextHook(() => {
  const queryClient = useQueryClient();

  const favoritesQuery = useQuery({
    queryKey: ['favorites'],
    queryFn: async (): Promise<Book[]> => {
      try {
        const stored = await AsyncStorage.getItem(FAVORITES_KEY);
        return stored ? JSON.parse(stored) : [];
      } catch (error) {
        console.error('Error loading favorites:', error);
        return [];
      }
    },
  });

  const saveFavoritesMutation = useMutation({
    mutationFn: async (favorites: Book[]) => {
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      return favorites;
    },
    onSuccess: (favorites) => {
      queryClient.setQueryData(['favorites'], favorites);
    },
  });

  const addToFavorites = useCallback((book: Book) => {
    const currentFavorites = favoritesQuery.data || [];
    const isAlreadyFavorite = currentFavorites.some(fav => fav.id === book.id);
    
    if (!isAlreadyFavorite) {
      const updatedFavorites = [...currentFavorites, book];
      saveFavoritesMutation.mutate(updatedFavorites);
    }
  }, [favoritesQuery.data, saveFavoritesMutation]);

  const removeFromFavorites = useCallback((bookId: string) => {
    const currentFavorites = favoritesQuery.data || [];
    const updatedFavorites = currentFavorites.filter(book => book.id !== bookId);
    saveFavoritesMutation.mutate(updatedFavorites);
  }, [favoritesQuery.data, saveFavoritesMutation]);

  const isFavorite = useCallback((bookId: string) => {
    const currentFavorites = favoritesQuery.data || [];
    return currentFavorites.some(book => book.id === bookId);
  }, [favoritesQuery.data]);

  return {
    favorites: favoritesQuery.data || [],
    isLoading: favoritesQuery.isLoading,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
  };
});